import { Request, Response } from "express";
import * as eventServices from "../services/eventService";
import  type { Event } from "../services/eventService";
import { HTTP_STATUS } from "../../../constants/httpConstants"

export const getAllEvent = (req: Request, res: Response) => {
       const eventList: Event[] = eventServices.getAllEvent();
       res.status(HTTP_STATUS.OK).json({
              message: "Events retrieved",
              count: eventList.length,
              data: eventList
       });
}

export const getEventById = (req: Request, res: Response) => {
       const eventId: number = Number(req.params.id);
       if(eventId <= 0 || !Number.isInteger(eventId)){
              return res.status(HTTP_STATUS.BAD_REQUEST).json({
                     message: "Id must be a positive number"
              });
       }

       const event = eventServices.getEventById(eventId);
       if(event === null){
              return res.status(HTTP_STATUS.NOT_FOUND).json({
                     message: "Event not found"
              });
       }

       return res.status(HTTP_STATUS.OK).json({
                     message: `Event with id: ${eventId} found`,
                     data: event
       });
}

export const getEventWithPopularity = (req: Request, res: Response) => {
       const eventId: number = Number(req.params.id);
       if(eventId <= 0 || !Number.isInteger(eventId)){
              return res.status(HTTP_STATUS.BAD_REQUEST).json({
                     message: "Id must be a positive number"
              });
       }

       const eventWithDetail = eventServices.getEventWithPopularity(eventId);
       if(eventWithDetail === null){
              return res.status(HTTP_STATUS.NOT_FOUND).json({
                     message: "Event not found"
              });
       }

       return res.status(HTTP_STATUS.OK).json({
              message: "Event popularity calculated",
              data: eventWithDetail
       });
}

export const createEvent = (req: Request, res: Response) => {
       try{
              if(typeof req.body.name !== "string" || req.body.name.trim() === ""){
                     return res.status(HTTP_STATUS.BAD_REQUEST).json({
                            message: "Missing required field: name"
                     });
              }

              if(typeof req.body.date !== "string" || req.body.date.trim() === ""){
                     return res.status(HTTP_STATUS.BAD_REQUEST).json({
                            message: "Missing required field: date."
                     });
              }
              if(typeof req.body.capacity !== "number" || req.body.capacity < 0){
                     return res.status(HTTP_STATUS.BAD_REQUEST).json({
                            message: "Missing required field: capacity. It must be a positive number"
                     });
              }
              const name: string = req.body.name;
              const date: string = req.body.date;
              const capacity: number = req.body.capacity;

              const newEvent: Event = eventServices.createEvent(name, date, capacity);
              res.status(HTTP_STATUS.CREATED).json({
                     message: "Event created",
                     data: newEvent
              });
       }
       catch (error) {
              return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
                     message: "Failed to create a new event.",
                     error: error instanceof Error ? error.message : String(error)
              });
       }
}

export const updateEvent = (req: Request, res: Response) =>{
       const eventId: number = Number(req.params.id);
       if(eventId <= 0 || !Number.isInteger(eventId)){
              return res.status(HTTP_STATUS.BAD_REQUEST).json({
                     message: "Id must be a positive number"
              });
       }

       if(req.body.name !== undefined){
              if(typeof req.body.name !== "string" || req.body.name.trim() === ""){
                     return res.status(HTTP_STATUS.BAD_REQUEST).json({
                            message: "Name field must be string"
                     });
              }
       }

       if(req.body.date !== undefined){
              if(typeof req.body.date !== "string" || req.body.date.trim() === ""){
                     return res.status(HTTP_STATUS.BAD_REQUEST).json({
                            message: "Missing required field: date"
                     });
              }
       }

       if(typeof req.body.capacity !== "number" || req.body.capacity < 0){
              return res.status(HTTP_STATUS.BAD_REQUEST).json({
                     message: "Missing required field: capacity. It must be a positive number"
              });
       }

       if(typeof req.body.registrationCount !== "number" || req.body.registrationCount < 0){
              return res.status(HTTP_STATUS.BAD_REQUEST).json({
                     message: "Missing required field: registrationCount. It must be a positive number"
              });
       }

       const name: string = req.body.name;
       const date: string = req.body.date;
       const capacity: number = req.body.capacity;
       const registrationCount: number = req.body.registrationCount;

       const updatedEvent = eventServices.updateEvent(eventId, name, date,capacity,registrationCount);
       if(updateEvent === null){
              return res.status(HTTP_STATUS.NOT_FOUND).json({
                     message: "Event not found"
              });
       }

       return res.status(HTTP_STATUS.OK).json({
              message: "Event updated successfully",
              data: updatedEvent
       });
}

export const deleteEvent = (req: Request, res: Response) =>{
       const eventId: number = Number(req.params.id);
       if(eventId <= 0 || !Number.isInteger(eventId)){
              return res.status(HTTP_STATUS.BAD_REQUEST).json({
                     message: "Id must be a positive number"
              });
       }

       const message: string = eventServices.deleteEvent(eventId);
       if(message === "Event not found"){
              return res.status(HTTP_STATUS.NOT_FOUND).json({
                     message: "Event not found"
              }); 
       }

       return res.status(HTTP_STATUS.OK).json({
              message: message,
       });
}

export const healthCheck = (req: Request, res: Response) => {
       res.status(200).json({
              status: "OK",
              uptime: process.uptime(),
              timestamp: new Date().toISOString(),
              version: "1.0.0",
       });
}