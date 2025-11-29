import { ZodObject } from "zod";
import { Request, Response, NextFunction } from "express";

const validate =
    (schema: ZodObject) =>
        (req: Request, res: Response, next: NextFunction) => {
            try {
                req.body = schema.parse(req.body);
                next();
            } catch (error: any) {
                return res.status(400).json({
                    status: false,
                    message: error.errors?.[0]?.message || "Invalid input",
                });
            }
        };

export default validate;
