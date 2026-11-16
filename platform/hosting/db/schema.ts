import {sqliteTable,text,integer,uniqueIndex,index} from 'drizzle-orm/sqlite-core';
export const aiJobs=sqliteTable('ai_jobs',{
 id:text('id').primaryKey().notNull(),owner:text('owner').notNull(),requestId:text('request_id').notNull(),payloadHash:text('payload_hash').notNull(),capability:text('capability').notNull(),createdMs:integer('created_ms').notNull(),state:text('state').notNull(),data:text('data').notNull()
},t=>[uniqueIndex('ai_jobs_request').on(t.owner,t.requestId),index('ai_jobs_owner_time').on(t.owner,t.createdMs)]);
