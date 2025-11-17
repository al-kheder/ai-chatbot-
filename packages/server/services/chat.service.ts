import fs from 'fs';
import path from 'path';
import OpenAI from 'openai';
import { conversationRepository } from '../repositories/conversation.repository';
import template from '../prompts/chatbot.txt';
//implementation Details
const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const aliInfo = fs.readFileSync(
    path.join(__dirname, '..', 'prompts', 'profile_ali_alkheder.md'),
    'utf-8'
);
const instructions = template.replace('{{profile_markdown}}', aliInfo);

type ChatResponse = {
    id: string;
    message: string;
};
//pupblic interface
//leaky abstraction

export const chatService = {
    async sendMessage(
        prompt: string,
        conversationId: string
    ): Promise<ChatResponse> {
        const response = await client.responses.create({
            model: 'gpt-4o-mini',
            input: prompt,
            instructions,
            temperature: 0.2,
            max_output_tokens: 200,
            previous_response_id:
                conversationRepository.getLastResponseId(conversationId),
        });
        conversationRepository.setLastResponseId(conversationId, response.id);
        return { id: response.id, message: response.output_text };
    },
};
