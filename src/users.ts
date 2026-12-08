
export type User = {
    id?: number;
    name: string;
    email: string;
    address: {
        city: string | null,
        country: string | null
    };
    skills: string[];
    avatar: string | null;

}

type userInput = {
    name: string;
    email: string;
    address?: {
        city?: string | null,
        country?: string | null
    };
    skills?: string[];
    avatar?: string | null;
}

let nextId = 1;

export function createUser(input: userInput): User {
    return {
        id: nextId++,
        name: input.name,
        email: input.email,
        address: {
            city: input.address?.city ?? null,
            country: input.address?.country ?? null
        },
        skills: [...(input.skills ?? [])],
        avatar: input.avatar ?? null

    }
}