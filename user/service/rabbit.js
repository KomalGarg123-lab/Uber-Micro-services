const amqp = require('amqplib');

const RABBITMQ_URL = process.env.RABBIT_URL;

let connection, channel;

async function connect() {
    connection = await amqp.connect(RABBITMQ_URL);
    channel = await connection.createChannel();
    console.log('Connected to RabbitMQ');
}

// --- MESSAGE BHEJNE WALA (Postman) ---
async function publishToQueue(queueName, data) {
    // Agar rasta (channel) nahi khula, toh pehle connection banao
    if (!channel) await connect();
    
    // Check karo ki us naam ka dabba (Queue) Post Office mein hai ya nahi
    await channel.assertQueue(queueName);
    
    // Data ko "Buffer" (plastic thaili) mein pack karke dabbe mein daal do
    channel.sendToQueue(queueName, Buffer.from(data));
    console.log("Chitthi nikal gayi:", queueName);
}

// --- MESSAGE RECIEVE KARNE WALA (Receiver) ---
async function subscribeToQueue(queueName, callback) {
    if (!channel) await connect();
    
    // Dabba check karo, agar nahi hai toh banao
    await channel.assertQueue(queueName);
    
    // Is dabbe par nazar rakho (Consume). Jaise hi kuch aaye, pakad lo!
    channel.consume(queueName, (message) => {
        // Chitthi ki thaili phaado aur text nikal kar main code (callback) ko de do
        callback(message.content.toString());
        
        // RabbitMQ ko bolo: "Bhai, chitthi mil gayi, ab isse apne register se mita do" (Ack)
        channel.ack(message);
    });
}

module.exports = {
    subscribeToQueue,
    publishToQueue,
    connect,
};
