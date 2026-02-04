import { Event, calculatePopularityScore, getEventById  } from "../src/api/v1/services/eventService";

describe("calculatePopularityScore", () => {
    it("should return popularity score of 24 with normal registration case", () => {
       // Arrange 
       const event: Event = {
              id: 2,
              name: "Startup Pitch Night",
              date: "2025-02-20T18:00:00.000Z",
              capacity: 50,
              registrationCount: 12,
       }

       // Act
       const result: number = calculatePopularityScore(event);
       
       // Assert
       expect(result).toBe(24);
       });

       it("should return popularity score of 0 with an edge case", () => {
       // Arrange 
       const event: Event = {
              id: 3,
              name: "Web Dev Workshop",
              date: "2025-02-10T10:00:00.000Z",
              capacity: 0,
              registrationCount: 0 
       }

       // Act
       const result: number = calculatePopularityScore(event);
       
       // Assert
       expect(result).toBe(0);
       });

       it("should return popularity score of 92.5 verifying rounding", () => {
       // Arrange 
       const event: Event = {
              id: 1,
              name: "Tech Conference 2025",
              date: "2025-03-15T09:00:00.000Z",
              capacity: 200,
              registrationCount: 185
       }

       // Act
       const result: number = calculatePopularityScore(event);
       
       // Assert
       expect(result).toBe(92.5);
       });
});

describe("getEventById", () => {
       it("should return correct event using event id number", () => {
       // Arrange 
       const event: Event = {
              id: 1,
              name: "Tech Conference 2025",
              date: "2025-03-15T09:00:00.000Z",
              capacity: 200,
              registrationCount: 185
       }

       // Act
       const result = getEventById(event.id);
       
       // Assert
       expect(result).toEqual(event);
       });

       it("should return null for non-existent ID", () => {
       // Arrange 
       const event: Event = {
              id: 66,
              name: "Last day at home",
              date: "2222-12-31T00:00:00.000Z",
              capacity: 253443,
              registrationCount: 0,
       }

       // Act
       const result = getEventById(event.id);
       
       // Assert
       expect(result).toBeNull();
       });
});