import { Table, Model, Column, DataType, Length, Unique, IsEmail, DeletedAt, Is, IsDate, IsBefore, HasMany } from 'sequelize-typescript'
import { Course } from '../course/course.model'

const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/
@Table({
    timestamps: true,
    tableName: 'user',
    freezeTableName: true,
    paranoid: true
})
export class User extends Model {
  
    @Length({ msg: "Нэрний урт 3-50 урттай байх ёстой", min:3, max:50 })  
    @Column({
  	  type: DataType.STRING,
  	  allowNull: false,
    })
  	name!: string

    
    @Unique({name:'email', msg:'Ийм имэйл аль хэдийн бүртгэгдсэн байна! Өөр имэйлээр бүртгүүлнэ үү'})
    @Is(emailRegex)
    @Column({
        type: DataType.STRING(255),
        allowNull: false,
    })  
  	email!: string

    @Column({
        type: DataType.BOOLEAN,
        allowNull: true,
        defaultValue: null,
    })
  	password!: string

    @DeletedAt
    deletionDate!: Date 

}