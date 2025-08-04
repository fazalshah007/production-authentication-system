
export class DataBase {
    constructor(database){
        this.database = database
    }

     async connectDB() {
        await this.database.connectDB()
    }
}