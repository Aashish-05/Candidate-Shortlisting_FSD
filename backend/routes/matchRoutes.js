const express = require('express');
const Candidate = require('../models/Candidate');
const axios = require('axios');
const router = express.Router();

// 3. Shortlist Candidates (Basic Logic)
router.post('/match', async (req, res) => {
    try {
        const { requiredSkills, minExperience } = req.body;
        
        if (!requiredSkills || !Array.isArray(requiredSkills)) {
            return res.status(400).json({ message: "requiredSkills array is required" });
        }

        // Get candidates that meet minimum experience (if provided)
        const query = minExperience ? { experience: { $gte: minExperience } } : {};
        const candidates = await Candidate.find(query);

        const matchedCandidates = candidates.map(candidate => {
            const matchedSkills = candidate.skills.filter(skill => 
                requiredSkills.some(reqSkill => reqSkill.toLowerCase() === skill.toLowerCase())
            );
            
            const score = matchedSkills.length / requiredSkills.length;
            
            return {
                ...candidate.toObject(),
                matchScore: score * 100, // percentage
                matchedSkills: matchedSkills
            };
        }).filter(c => c.matchScore > 0)
        .sort((a, b) => b.matchScore - a.matchScore);

        res.json(matchedCandidates);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 4. AI-Based Candidate Suggestion
router.post('/ai/shortlist', async (req, res) => {
    try {
        const { requiredSkills, minExperience, candidates } = req.body;
        
        if (!candidates || candidates.length === 0) {
            return res.status(400).json({ message: "No candidates provided for AI shortlisting" });
        }

        const candidatesText = candidates.map((c, index) => 
            `ID: ${c._id} | Name: ${c.name} | Skills: ${c.skills.join(', ')} | Experience: ${c.experience} years | Bio: ${c.bio || 'N/A'}`
        ).join('\n');

        const prompt = `
        Job requires: ${requiredSkills.join(', ')} (Minimum ${minExperience || 0}+ years experience)
        
        Candidates:
        ${candidatesText}
        
        Rank candidates and explain why. Provide the output strictly in a structured JSON format. It must be an array of objects.
        Format:
        [
            {
                "candidateId": "THE EXACT ID STRING PROVIDED",
                "name": "Candidate Name",
                "aiScore": 85,
                "aiRecommendation": "Detailed text explanation of why this candidate is suitable or not."
            }
        ]
        DO NOT include any text outside the JSON array.
        `;

        const openRouterResponse = await axios.post("https://openrouter.ai/api/v1/chat/completions", {
            model: "openrouter/free", // uses whatever free model is currently available
            messages: [
                {
                    role: "system",
                    content: "You are an expert technical recruiter AI. You analyze candidate profiles against job requirements and return JSON output."
                },
                {
                    role: "user",
                    content: prompt
                }
            ]
        }, {
            headers: {
                "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                "Content-Type": "application/json"
            }
        });

        const aiMessage = openRouterResponse.data.choices[0].message.content;
        
        // Extract JSON from response if there are markdown blocks
        let jsonOutput = aiMessage;
        const jsonMatch = aiMessage.match(/```json([\s\S]*?)```/);
        if (jsonMatch) {
            jsonOutput = jsonMatch[1].trim();
        }

        const parsedAIResult = JSON.parse(jsonOutput);
        
        // merge with original candidates
        const finalCandidates = candidates.map(c => {
            const aiData = parsedAIResult.find(r => r.name === c.name || r.candidateId === c._id.toString());
            return {
                ...c,
                aiScore: aiData ? aiData.aiScore : null,
                aiRecommendation: aiData ? aiData.aiRecommendation : null
            };
        });

        res.json(finalCandidates.sort((a, b) => (b.aiScore || 0) - (a.aiScore || 0)));
    } catch (error) {
        console.error("AI Error:", error.response ? error.response.data : error.message);
        res.status(500).json({ message: error.message || "Failed to process AI shortlisting" });
    }
});

module.exports = router;
