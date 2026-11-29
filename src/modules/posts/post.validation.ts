import * as z from "zod";
import { generalRules } from "../../common/utilities/generalRules";
import { allowEnum, AvilabilityEnum } from "../../common/enum/post.enum";


export const createPostSchema = {
    body: z.strictObject({
        content: z.string().min(1).trim().optional(),
        attachments: z.array(generalRules.file).optional(),

        allowComment: z.enum(allowEnum).default(allowEnum.allow),
        availability: z.enum(AvilabilityEnum).default(AvilabilityEnum.public),
        tags: z.array(generalRules.id).optional()
    })
    .superRefine((args, ctx) => {
        if (!args.content && !args.attachments?.length) {
            ctx.addIssue({
                code: "custom",
                message: "content is required",
                origin: ["content"]
            });
        }

        if (args?.tags?.length) {
            const uniqueTags = new Set(args.tags)
            if (args.tags.length !== uniqueTags.size) {
                ctx.addIssue({
                    code: "custom",
                    message: "Duplicate on tags id",
                    origin: ["tags"]
                });
            }
        }
    })
}