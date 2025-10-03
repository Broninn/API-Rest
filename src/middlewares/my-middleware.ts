import { NextFunction, Request, Response } from "express";

export function myMiddleware(req: Request, res: Response, next: NextFunction) {
    
    req.user_id = "123"
    
    console.log("Passei no middleware");

    return next();
}