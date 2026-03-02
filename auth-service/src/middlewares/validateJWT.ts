import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface JwtPayload {
    UserId: string;
    iat: number;
    exp: number;
}

export const validateJWT = (
    req: Request,
    res: Response,
    next: NextFunction
) => {

    const authHaeder = req.headers.authorization;

    if (!authHaeder?.startsWith ('Bearer '))
    {
        res.status(401)
        .json ({ message: "A auttorização é inválida ou está perdida"});
        return;
    }

    const token = authHaeder.split(' ')[1];

    try {
        const payload = jwt.verify (token, process.env.JWT_SECRET as string) as JwtPayload;

        (req as any).userId = payload.UserId;
        next ();
    } catch (err) {
        res.status (401)
        .json ({ message: "token inválido ou expirado."});
        return;
    }

}