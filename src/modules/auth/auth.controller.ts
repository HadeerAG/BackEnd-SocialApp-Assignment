import { Router } from "express";
import AS from "./auth.service.js";
import { Validation } from "../../common/middleware/validation.js";
import * as AV from "./auth.validation.js";
import { SuccessResponse } from "../../common/middleware/successResponse.js";

 const authRouter = Router()

authRouter.post("/signUp",Validation(AV.signUpSchema), AS.signUp, SuccessResponse)
authRouter.post("/signup/gmail", AS.signUpWithGmail, SuccessResponse)
authRouter.post("/signIn",Validation(AV.signinSchema), AS.signIn, SuccessResponse);
authRouter.post("/refresh-token",Validation(AV.refreshTokenSchema), AS.refreshToken, SuccessResponse);
authRouter.patch("/forget-password",Validation(AV.forgetPasswordSchema),AS.forgetPassword, SuccessResponse);
authRouter.patch("/reset-password",Validation(AV.resetPasswordSchema),AS.resetPassword, SuccessResponse);
authRouter.patch("/confirmEmail",Validation(AV.confirmEmailSchema),AS.confirmEmail, SuccessResponse);
authRouter.patch("/resendOTP",Validation(AV.reSendOTPSchema),AS.resendOtp, SuccessResponse);


 export default authRouter