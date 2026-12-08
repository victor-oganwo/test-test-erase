import { describe, expect, it } from "vitest";
import { createUser, type User } from "../src/users.js";

// Matchers: toBe, toEqual, toThrow,
// toMatchObject, toBeNull, toHaveProperty,
// toHaveLength, toContain.

describe("createUser", () => {
  it("returns an object with the expected shape", () => {
    const user: User = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    expect(user).toEqual({
      id: expect.any(Number),
      name: "Alice",
      email: "alice@example.com",
      address: {
        city: null,
        country: null,
      },
      skills: [],
      avatar: null,
    });
  });

  it("returns a user with string avatar, email, and name properties", () => {
    const newUser = createUser({
      avatar: "image.jpeg",
      email: "example@example.com",
      name: "example name",
    });

    expect(newUser).toMatchObject({
      avatar: expect.any(String),
      email: expect.any(String),
      name: expect.any(String),
    });
  });

  it("preserves the provided name and email", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    expect(user.name).toBe("Alice");
    expect(user.email).toBe("alice@example.com");
  });

  it("throws a TypeError when the input is null", () => {
    // Deliberately pass invalid input to check runtime behavior.
    // @ts-expect-error null is not a valid user input.
    expect(() => createUser(null)).toThrow(TypeError);
  });

  it("defaults missing avatar and address fields to null", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    expect(user.avatar).toBeNull();
    expect(user.address.city).toBeNull();
    expect(user.address.country).toBeNull();
  });

  it("has an id and the provided nested address properties", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
      address: {
        city: "Paris",
        country: "France",
      },
    });

    expect(user).toHaveProperty("id", expect.any(Number));
    expect(user).toHaveProperty("address.city", "Paris");
    expect(user).toHaveProperty("address.country", "France");
  });

  it("starts with an empty skills list when no skills are provided", () => {
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
    });

    expect(user.skills).toHaveLength(0);
  });

  it("includes the provided skills in a separate array", () => {
    const skills = ["TypeScript", "Vitest"];
    const user = createUser({
      name: "Alice",
      email: "alice@example.com",
      skills,
    });

    expect(user.skills).toContain("TypeScript");
    expect(user.skills).toContain("Vitest");
    expect(user.skills).not.toBe(skills);
  });
});
