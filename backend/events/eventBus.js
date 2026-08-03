import { EventEmitter } from 'events';

class EventBus extends EventEmitter {
    emit(event, payload) {
        console.log(`EVENT ${event} TRIGGERED`);
        super.emit(event, payload);
    }
}

const eventBus = new EventBus();

export default eventBus;