import { Table, Model, Column, DataType, Length, Unique, IsEmail, DeletedAt, Is, IsDate, IsBefore } from 'sequelize-typescript'

const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/
const Roles = [ 'super-admin', 'editor', 'writer', 'observer' ]


@Table({
    timestamps: true,
    tableName: 'admin',
    freezeTableName: true,
    paranoid: true
})

export class Admin extends Model {

  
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
        type: DataType.STRING(255),
        allowNull: false,
    })
  	password!: string

    @Column({
      type: DataType.ENUM({values: Roles}),
      allowNull: false,
      defaultValue: 'editor'
    })
    role!: string

    @DeletedAt
    deletionDate!: Date 
}