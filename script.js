class Device {
    constructor(watts) {
        this.consumption = watts;
        this.pluggedIn = false;
    }
    static totalConsumption = function () {
        let total = 0;
        for (let item of Device.allDevices) {
            if (item.pluggedIn){
                total += item.consumption;
            }
        }
        return total
    }
    isPlugedIn = function (plug) {
        this.pluggedIn = plug;
    }
}

Device.allDevices = [];

class Lamp extends Device {
    constructor(watts, light) {
        super(watts);
        this.light = light;
        Device.allDevices.push(this);
    }
}

class Computer extends Device {
    constructor(watts, power) {
        super(watts);
        this.power = power;
        Device.allDevices.push(this);
    }
}

const computer = new Computer(600, "medium");
computer.isPlugedIn(true);

const lamp = new Lamp(30, "warm")
lamp.isPlugedIn(true);

console.log(computer);
console.log(lamp);

console.log(Device.totalConsumption());