// controllers/chatController.js
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize the SDK with your API key
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

const generateChatResponse = async (req, res) => {
    try {
        const { message } = req.body;
        if (!message) {
            return res.status(400).json({ error: "Message is required" });
        }

        // For text-only input, use the gemini-1.5-flash model
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const result = await model.generateContentStream(message);

        // Set headers for streaming
        res.setHeader('Content-Type', 'text/plain');
        res.setHeader('Transfer-Encoding', 'chunked');

        for await (const chunk of result.stream) {
            const chunkText = chunk.text();
            res.write(chunkText); // Stream each chunk to the client
        }

        res.end(); // End the response stream
    } catch (error) {
        console.error("Error generating chat response:", error);
        res.status(500).json({ error: "Failed to generate response" });
    }
};

module.exports = { generateChatResponse };