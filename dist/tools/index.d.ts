import { z } from 'zod';
export declare const RepositorySchema: z.ZodObject<{
    owner: z.ZodString;
    name: z.ZodString;
}, "strip", z.ZodTypeAny, {
    owner: string;
    name: string;
}, {
    owner: string;
    name: string;
}>;
export declare const ListPullRequestsSchema: z.ZodObject<{
    repository: z.ZodObject<{
        owner: z.ZodString;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        owner: string;
        name: string;
    }, {
        owner: string;
        name: string;
    }>;
    state: z.ZodOptional<z.ZodEnum<["open", "closed", "all"]>>;
    author: z.ZodOptional<z.ZodString>;
    base: z.ZodOptional<z.ZodString>;
    head: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    repository: {
        owner: string;
        name: string;
    };
    state?: "open" | "closed" | "all" | undefined;
    head?: string | undefined;
    base?: string | undefined;
    author?: string | undefined;
}, {
    repository: {
        owner: string;
        name: string;
    };
    state?: "open" | "closed" | "all" | undefined;
    head?: string | undefined;
    base?: string | undefined;
    author?: string | undefined;
}>;
export declare const GetPullRequestSchema: z.ZodObject<{
    repository: z.ZodObject<{
        owner: z.ZodString;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        owner: string;
        name: string;
    }, {
        owner: string;
        name: string;
    }>;
    number: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    number: number;
    repository: {
        owner: string;
        name: string;
    };
}, {
    number: number;
    repository: {
        owner: string;
        name: string;
    };
}>;
export declare const CreatePullRequestSchema: z.ZodObject<{
    repository: z.ZodObject<{
        owner: z.ZodString;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        owner: string;
        name: string;
    }, {
        owner: string;
        name: string;
    }>;
    title: z.ZodString;
    body: z.ZodString;
    head: z.ZodString;
    base: z.ZodString;
    draft: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    head: string;
    base: string;
    title: string;
    body: string;
    repository: {
        owner: string;
        name: string;
    };
    draft?: boolean | undefined;
}, {
    head: string;
    base: string;
    title: string;
    body: string;
    repository: {
        owner: string;
        name: string;
    };
    draft?: boolean | undefined;
}>;
export declare const UpdatePullRequestSchema: z.ZodObject<{
    repository: z.ZodObject<{
        owner: z.ZodString;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        owner: string;
        name: string;
    }, {
        owner: string;
        name: string;
    }>;
    number: z.ZodNumber;
    title: z.ZodOptional<z.ZodString>;
    body: z.ZodOptional<z.ZodString>;
    state: z.ZodOptional<z.ZodEnum<["open", "closed"]>>;
}, "strip", z.ZodTypeAny, {
    number: number;
    repository: {
        owner: string;
        name: string;
    };
    state?: "open" | "closed" | undefined;
    title?: string | undefined;
    body?: string | undefined;
}, {
    number: number;
    repository: {
        owner: string;
        name: string;
    };
    state?: "open" | "closed" | undefined;
    title?: string | undefined;
    body?: string | undefined;
}>;
export declare const MergePullRequestSchema: z.ZodObject<{
    repository: z.ZodObject<{
        owner: z.ZodString;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        owner: string;
        name: string;
    }, {
        owner: string;
        name: string;
    }>;
    number: z.ZodNumber;
    commitTitle: z.ZodOptional<z.ZodString>;
    commitMessage: z.ZodOptional<z.ZodString>;
    mergeMethod: z.ZodOptional<z.ZodEnum<["merge", "squash", "rebase"]>>;
}, "strip", z.ZodTypeAny, {
    number: number;
    repository: {
        owner: string;
        name: string;
    };
    commitTitle?: string | undefined;
    commitMessage?: string | undefined;
    mergeMethod?: "merge" | "squash" | "rebase" | undefined;
}, {
    number: number;
    repository: {
        owner: string;
        name: string;
    };
    commitTitle?: string | undefined;
    commitMessage?: string | undefined;
    mergeMethod?: "merge" | "squash" | "rebase" | undefined;
}>;
export declare const ClosePullRequestSchema: z.ZodObject<{
    repository: z.ZodObject<{
        owner: z.ZodString;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        owner: string;
        name: string;
    }, {
        owner: string;
        name: string;
    }>;
    number: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    number: number;
    repository: {
        owner: string;
        name: string;
    };
}, {
    number: number;
    repository: {
        owner: string;
        name: string;
    };
}>;
export declare const GetReviewsSchema: z.ZodObject<{
    repository: z.ZodObject<{
        owner: z.ZodString;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        owner: string;
        name: string;
    }, {
        owner: string;
        name: string;
    }>;
    number: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    number: number;
    repository: {
        owner: string;
        name: string;
    };
}, {
    number: number;
    repository: {
        owner: string;
        name: string;
    };
}>;
export declare const AddReviewSchema: z.ZodObject<{
    repository: z.ZodObject<{
        owner: z.ZodString;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        owner: string;
        name: string;
    }, {
        owner: string;
        name: string;
    }>;
    number: z.ZodNumber;
    body: z.ZodString;
    event: z.ZodEnum<["APPROVE", "REQUEST_CHANGES", "COMMENT"]>;
    comments: z.ZodOptional<z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        line: z.ZodNumber;
        body: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
        body: string;
        line: number;
    }, {
        path: string;
        body: string;
        line: number;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    number: number;
    body: string;
    event: "APPROVE" | "REQUEST_CHANGES" | "COMMENT";
    repository: {
        owner: string;
        name: string;
    };
    comments?: {
        path: string;
        body: string;
        line: number;
    }[] | undefined;
}, {
    number: number;
    body: string;
    event: "APPROVE" | "REQUEST_CHANGES" | "COMMENT";
    repository: {
        owner: string;
        name: string;
    };
    comments?: {
        path: string;
        body: string;
        line: number;
    }[] | undefined;
}>;
//# sourceMappingURL=index.d.ts.map