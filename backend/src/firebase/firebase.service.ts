import { Injectable, OnModuleInit } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import * as admin from 'firebase-admin';

@Injectable()
export class FirebaseService implements OnModuleInit {
  private db: any;
  private auth: any;
  private storage: any;
  private initialized = false;

  onModuleInit() {
    try {
      console.log('Firebase admin loaded:', !!admin);
      console.log('Firebase credential available:', !!admin.credential);
      
      // Try to load credentials from Firebase service account JSON file or env var
      const credentialsPath = path.join(process.cwd(), 'firebase-service-account.json');
      const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
      const hasFileCredentials = fs.existsSync(credentialsPath);
      const hasEnvCredentials = !!serviceAccountJson;

      if (hasFileCredentials || hasEnvCredentials) {
        console.log('Loading Firebase credentials from service account');
        const credential = hasFileCredentials
          ? credentialsPath
          : JSON.parse(serviceAccountJson as string);
        // Use the original Firebase service account JSON file
        admin.initializeApp({
          credential: admin.credential.cert(credential),
          databaseURL: 'https://proyecto-servicios-7d582-default-rtdb.firebaseio.com',
          storageBucket: 'proyecto-servicios-7d582.appspot.com',
        });
        this.initialized = true;

        // Realtime Database instead of Firestore
        this.db = admin.database();
        this.auth = admin.auth();
        this.storage = admin.storage();
        
        console.log('Firebase initialized successfully with Realtime Database');
      } else {
        console.warn('Firebase service account file not found, skipping initialization');
        // Initialize with mock objects to prevent crashes
        this.db = {
          ref: (path: string) => ({
            push: async () => ({ key: 'mock-id' }),
            set: async () => ({}),
            get: async () => ({ exists: false, val: () => null }),
            update: async () => ({}),
            remove: async () => ({}),
            once: async () => ({ exists: false, val: () => null }),
            orderByChild: () => ({ equalTo: () => ({ once: async () => ({ exists: false, val: () => null }) }) }),
          }),
        };
        this.auth = {};
        this.storage = {};
      }
    } catch (error) {
      console.error('Error initializing Firebase:', error);
      // Initialize with mock objects to prevent crashes
      this.db = {
        ref: (path: string) => ({
          push: async () => ({ key: 'mock-id' }),
          set: async () => ({}),
          get: async () => ({ exists: false, val: () => null }),
          update: async () => ({}),
          remove: async () => ({}),
          once: async () => ({ exists: false, val: () => null }),
          orderByChild: () => ({ equalTo: () => ({ once: async () => ({ exists: false, val: () => null }) }) }),
        }),
      };
      this.auth = {};
      this.storage = {};
    }
  }

  getDatabase(): any {
    return this.db;
  }

  getAuth(): any {
    return this.auth;
  }

  getStorage(): any {
    return this.storage;
  }

  isInitialized(): boolean {
    return this.initialized;
  }
}
