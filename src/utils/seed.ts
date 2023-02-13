import { faker } from '@faker-js/faker'
import { Admin } from '../entities/admin/admin.model'
import { User } from '../entities/user/user.model'
import { admins } from './seeds/adminSeeds'
import { users } from './seeds/usersSeeds'
export function createRandomUser():any {
    return {
        name: faker.name.fullName(),
        email: faker.internet.email(),
        password: '1234'
    }
}

export function createRandomUsers(numberOfRecords: number):any {
    const users:any = []
    for( let i = 1; i <= numberOfRecords; i ++ ) {
        users.push({ id: i,...createRandomUser()})
     }
     return users
}

export function createRandomAdmin():any {
    return {
        name: faker.name.fullName(),
        email: faker.internet.email(),
        password: '1234',
        role: 'editor'
    }
}

export function createRandomAdmins(numberOfRecords: number):any {
    const admins:any = [{ id: 1, name: 'Super Admin', email:'admin@gmail.com', password: 'admin', role: 'super-admin' }]
    for( let i = 1; i <= numberOfRecords; i ++ ) {
        admins.push({ id: i + 1,...createRandomAdmin()})
    }
     return admins
}

export function runSeeds() {
    users.map( user => {
        User.create(user)
    })
    admins.map( admin => {
        Admin.create(admin)
    })
}

