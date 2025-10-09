import { Request, Response } from "express";
import { AppError } from "../utils/AppError";
import { z } from "zod";

export class ProductsController {
  index(req: Request, res: Response) {
    const { page, limit } = req.query;
    return res.send(`Página ${page} - Exibindo ${limit} produtos por página`);
  }

  show(req: Request, res: Response) {}

  create(req: Request, res: Response) {
    const bodySchema = z.object({
      name: z
        .string({
          required_error: "O nome é obrigatório",
        })
        .trim()
        .min(6, { message: "O nome deve ter no mínimo 6 caracteres" }),
      price: z
        .number({
          required_error: "O preço é obrigatório",
        })
        .positive({ message: "O preço deve ser positivo" }), //.nullish() -> deixar opcional
    });

    const { name, price } = bodySchema.parse(req.body);

    // throw new Error("Erro inesperado.");
    // throw new AppError("Erro de aplicação.");
    res.status(201).json({ name, price, user_id: req.user_id });
  }

  update(req: Request, res: Response) {}

  delete(req: Request, res: Response) {}
}
