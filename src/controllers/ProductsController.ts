import { Request, Response } from "express";

export class ProductsController {
    
  index(req: Request, res: Response) {
    const { page, limit } = req.query;
    return res.send(`Página ${page} - Exibindo ${limit} produtos por página`);
  }

  show(req: Request, res: Response) {}

  create(req: Request, res: Response) {
    const { name, price } = req.body;
    res.status(201).json({ name, price, user_id: req.user_id });
  }

  update(req: Request, res: Response) {}

  delete(req: Request, res: Response) {}
}
