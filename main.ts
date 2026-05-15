class Message {
    constructor(
        public content: string,
        public sender: string,
        public date: Date = new Date()
    ) {}
}

abstract class Member {
    protected m!: Mediator

    constructor(
        public name: string
    ) {}
    
    protected setMediator(mediator: Mediator) {
        this.m = mediator
    }

    public sendMessage(message: string): void {
        this.m.sendMessage(message, this.name)
    }

    public receiveMessage(message: Message) {
        console.log(`${message.sender} at ${message.date}: ${message.content}`)
    }
}

class AdminMember extends Member {
    constructor(name: string) {
        super(name)
    }

    public addMember(name: string, isAdmin: boolean) {
        this.m.addMember(name, isAdmin)
    }

    public removeMember(name: string) {
        this.m.removeMember(name)
    }
}

class RegularMember extends Member {
    constructor(name: string) {
        super(name)
    }
}

interface MediatorInterface {
    //ADMIN ONLY
    addMember(name: string, isAdmin: boolean): void
    removeMember(name: string): void

    //ALL MEMBERS
    sendMessage(content: string, sender: string): void
}

class Mediator implements MediatorInterface {
    members: Array<Member> = new Array<Member>

    addMember(name: string, isAdmin: boolean): void {
        if(isAdmin) {
            this.members.push(new AdminMember(name))
        } else {
            this.members.push(new RegularMember(name))
        }
    }

    removeMember(name: string): void {
        this.members = this.members.filter(m => m.name !== name)
    }

    sendMessage(content: string, sender: string): void {
        const message = new Message(content, sender)
        this.members.forEach(m => m.receiveMessage(message))
    }
}