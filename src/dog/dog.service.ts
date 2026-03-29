import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {

    public getHello(): string {
        return 'Hello from Dog Service!';
    }

    public introduce(): string {
        return 'My name is Rex, I am a dog!';
    }
    public modifyDetail(): string {
    return 'Successfully modified!';
    }
}
