import * as redis from 'redis'

const client = redis.createClient()

export function cache() {
    client.on( 'connect', () => {
        console.log('redis client connected')
    })

    client.on( 'error', (error) => {
        console.error('redis client error: ', error)
    })
}





