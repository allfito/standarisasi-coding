const User = require("../src/User");

describe("User", () => {
  describe("getDisplayName()", () => {
    it("should return name and email in parentheses", () => {
      // Arrange
      const user = new User("Fito", "fito@example.com");

      // Act
      const result = user.getDisplayName();

      // Assert
      expect(result).toBe("Fito (fito@example.com)");
    });
  });

  describe("changeName()", () => {
    it("should update the user name", () => {
      // Arrange
      const user = new User("Fito", "fito@example.com");

      // Act
      const result = user.changeName("Fito Al Anshori");

      // Assert
      expect(result).toBe("Fito Al Anshori");
      expect(user.name).toBe("Fito Al Anshori");
    });

    it("should throw an error when name is empty", () => {
      // Arrange
      const user = new User("Fito", "fito@example.com");

      // Act & Assert
      expect(() => user.changeName("")).toThrow(
        "Name must be a non-empty string",
      );
    });
  });
});
