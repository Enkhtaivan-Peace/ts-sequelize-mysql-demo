import { Express, NextFunction,Response ,Request} from "express";

function errorHandler( err:any, req:Request, res:Response, next:NextFunction ) {
    console.log(err)
    const error = { ...err };
    error.message = err.message;
    
    if (error.name === "JsonWebTokenError" && error.message === "invalid token") {
        error.message = "Буруу токен дамжуулсан байна!";
        error.statusCode = 400;
    }
    if (error.name === "JsonWebTokenError" && error.message === "jwt malformed") {
        error.message = "Энэ үйлдлийг хийхийн тулд нэвтрэх token хэрэгтэй!";
        error.statusCode = 500;
    }
    if (error.name === "TokenExpiredError" && error.message === "jwt expired") {
        error.message = "Token-ний хугацаа дууссан байна! Дахин нэвтэрнэ үү";
        error.statusCode = 500;
    }

    if (error.code === 11000) {
        error.message = "Энэ талбарын утгыг давхардуулж өгч болохгүй!";
        error.statusCode = 400;
    }

    if (error.name === "SequelizeUniqueConstraintError") {
        error.message = "Энэ өгөгдөл давтагдаж бүртгэгдэх боломжгүй!"
        error.statusCode = 400
    }
    if (error.name === "SequelizeValidationError") {
        error.message = "Талбарын шүүлтүүрт нийцсэнгүй"
        error.statusCode = 400
    }

    if (error)
        res.status( err.statusCode || 500).json({
            success: false,
            error,
        });
}

function unhandledRejection( error:any ) {
    const { name, message, errors } = error
    throw error
}

export function error( app:Express ) {
    app.use(errorHandler)
    process.on('unhandledRejection', unhandledRejection)
}