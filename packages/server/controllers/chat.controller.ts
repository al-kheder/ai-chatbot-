import type { Request, Response } from 'express';
import { chatService } from '../services/chat.service';
import z from 'zod';

//implementation details
const chatSchema = z.object({
    prompt: z
        .string()
        .trim()
        .min(1, 'Prompt is required')
        .max(1000, 'Prompt is too long'),
    conversationId: z.uuid('Invalid conversation ID'),
});

//public interface
export const chatController = {
    async sendMessage(req: Request, res: Response) {
        const parsedResult = chatSchema.safeParse(req.body);
        if (!parsedResult.success) {
            return res.status(400).json({ error: parsedResult.error.format() });
        }
        try {
            const { prompt, conversationId } = parsedResult.data;
            const response = await chatService.sendMessage(
                prompt,
                conversationId
            );
            res.json({ message: response.message });
        } catch (error) {
            console.error('Error handling /api/chat:', error);
            res.status(500).json({ error: 'Failed to generate a response' });
        }
    },
};
