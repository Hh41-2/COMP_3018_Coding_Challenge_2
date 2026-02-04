export const popularityTierList = (
       score: number
):
       |"Hot"
       |"Popular"
       |"Moderate"
       |"Building"
       |"New" => {
       if(score >= 90) return "Hot";
       if(score >= 70) return "Popular";
       if(score >= 50) return "Moderate";
       if(score >= 25) return "Building";
       return "New"
}

export interface Event {
       id: number;
       name: string;
       date: string;
       capacity: number;
       registrationCount: number;
}

export type EventWithDetail = Event & {
       spotsRemaining: number;
       popularityScore: number;
       popularityTier: string;
}

export const eventList: Event[] = [
       {
       id: 1,
       name: "Tech Conference 2025",
       date: "2025-03-15T09:00:00.000Z",
       capacity: 200,
       registrationCount: 185
       },
       {
       id: 2,
       name: "Startup Pitch Night",
       date: "2025-02-20T18:00:00.000Z",
       capacity: 50,
       registrationCount: 12       
       },
       {
       id: 3,
       name: "Web Dev Workshop",
       date: "2025-02-10T10:00:00.000Z",
       capacity: 30,
       registrationCount: 30       
       }
]

export const calculatePopularityScore = (event: Event): number => {
       if(event.capacity === 0){
              return 0;
       }
       const score: number = (event.registrationCount / event.capacity) * 100;
       const result: number = Math.round(score * 10) / 10;
       return result;
}

export const createEvent = (name: string,date: string, capacity: number): Event => {
       const lastId: number = eventList.length > 0 ? eventList[eventList.length - 1].id : 0;

       const newEvent: Event = {
              id: lastId +1,
              name: name,
              date: date,
              capacity: capacity,
              registrationCount: 0
       }
       eventList.push(newEvent);
       return newEvent;
}

export const getAllEvent = (): Event[] => {
       return eventList;
}

export const getEventById = (id: number): Event | null => {
       const event = eventList.find( (x) => x.id === id);
       
       return event ? event : null;
}

export const updateEvent = (id: number, newName?: string, newDate?: string, newCapacity?: number, newRegistrationCounts?: number): Event | null=> {
       const event = getEventById(id);

       if(event === null){
              return null;
       }

       if(newName !== undefined){
              event.name = newName;
       }

       if(newDate !== undefined){
              event.date = newDate;
       }

       if(newCapacity !== undefined){
              event.capacity = newCapacity;
       }

       if(newRegistrationCounts !== undefined){
              event.registrationCount = newRegistrationCounts;
       }

       return event;
}

export const calculateRemainingSpots = (event: Event): number => {
       return event.capacity - event.registrationCount;
}

export const getEventWithPopularity = (id: number): EventWithDetail | null => {
       const event = getEventById(id);
       if(event === null){
              return null;
       }

       const popularityScore = calculatePopularityScore(event);
       const eventWithDetail: EventWithDetail = {
              ...event,
              spotsRemaining: calculateRemainingSpots(event),
              popularityScore: popularityScore,
              popularityTier: popularityTierList(popularityScore)
       }

       return eventWithDetail;
}

export const deleteEvent = (id: number): string => {
       const index = eventList.findIndex( (x) => x.id === id);
       if(index < 0){
              return "Event not found";
       }

       eventList.splice(index, 1);
       return `Event with id: ${id} was successfully deleted.`;

}