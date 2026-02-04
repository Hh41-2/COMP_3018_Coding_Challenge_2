import request from "supertest";
import app from "../src/app";
import * as eventController from "../src/api/v1/controllers/eventController";

jest.mock("../src/api/v1/controllers/eventController", () => ({
    healthCheck: jest.fn((req, res) => res.status(200).send()),
    getAllEvent: jest.fn((req, res) => res.status(200).send()),
    getEventById: jest.fn((req, res) => res.status(200).send()),
    getEventWithPopularity: jest.fn((req, res) => res.status(200).send()),
    updateEvent: jest.fn((req, res) => res.status(200).send()),
    createEvent: jest.fn((req, res) => res.status(201).send()),
    deleteEvent: jest.fn((req, res) => res.status(200).send()),
}));

describe("Route Tests using mocks", () => {
       it("should call a function getAllEvent controller", async () => {
              // Act
              await request(app).get("/api/v1/events");

              // Assert
              expect(eventController.getAllEvent).toHaveBeenCalled();
       })

       it("should call a function getEventById controller", async () => {
              // Act
              await request(app).get("/api/v1/events/:id");

              // Assert
              expect(eventController.getEventById).toHaveBeenCalled();
       })

       it("should call a function createEvent controller", async () => {
              // Arange
              const mockEvent = {
                     name: "new event",
                     date: "2026/12/31T00:00:00:000Z",
                     capacity: 539002
              }
              
              // Act
              await request(app).post("/api/v1/events").send(mockEvent);

              // Assert
              expect(eventController.createEvent).toHaveBeenCalled();
       })

       it("should call a function getAllEvent controller", async () => {
              // Act
              await request(app).delete("/api/v1/events/2");

              // Assert
              expect(eventController.deleteEvent).toHaveBeenCalled();
       })


});