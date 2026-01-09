import { MongooseModuleOptions } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

export const databaseConfig = (): MongooseModuleOptions => {
  const uri = process.env.MONGO_URI ?? 'mongodb://localhost:27017/family_tree';

  if (!uri) {
    throw new Error('❌ MONGO_URI is not defined');
  }

  // mask password if exists
  const maskedUri = uri.replace(/(mongodb(\+srv)?:\/\/.*?:).*?@/, '$1******@');

  console.log('🟢 Connecting MongoDB...');
  console.log('🔗 URI:', maskedUri);

  return {
    uri,
    connectionFactory: (connection: Connection) => {
      console.log('✅ MongoDB connected');
      console.log('📦 Database:', connection.name);

      connection.on('error', (err) => {
        console.error('❌ MongoDB connection error:', err);
      });

      connection.on('disconnected', () => {
        console.warn('⚠️ MongoDB disconnected');
      });

      return connection;
    },
  };
};
