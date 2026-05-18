import { Request, Response } from 'express';
import { classifyProduct } from '../services/classifier';
import { calculateDuty } from '../services/tariff';

export const classify = async (req: Request, res: Response) => {
  try {
    const { description } = req.body;

    if (!description || typeof description !== 'string') {
      res.status(400).json({ error: 'Product description is required' });
      return;
    }

    // Call classification service
    const classification = await classifyProduct(description);

    // Calculate tariff
    const tariff = calculateDuty(classification.hs_code);

    res.json({
      hs_code: classification.hs_code,
      confidence: classification.confidence,
      reasoning: classification.reasoning,
      estimated_duty: tariff,
    });
  } catch (error: any) {
    console.error('Classification error:', error);
    res.status(500).json({ error: error.message || 'Classification failed' });
  }
};

export const getHistory = async (req: Request, res: Response) => {
  try {
    // TODO: Fetch from database
    const history = [
      {
        id: '1',
        description: 'Bluetooth wireless headphones',
        hs_code: '8517.62',
        confidence: 0.89,
        created_at: new Date().toISOString(),
      },
    ];
    res.json(history);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to fetch history' });
  }
};
