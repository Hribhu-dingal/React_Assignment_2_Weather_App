export interface WeatherType{
    name: string
    main: {
        temp:number,
        pressure: string
        humidity: string
    },
    weather: {
        description: string,
        icon: string,
    }[],
    wind:{
        speed: number
    }
}