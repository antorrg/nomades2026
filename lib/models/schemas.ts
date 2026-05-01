import { pgTable, uuid, varchar, timestamp, boolean, pgEnum, integer, decimal  } from 'drizzle-orm/pg-core'


export const enumRole = pgEnum('role', ['DUENO', 'ADMIN', 'EMPLEADO', 'USUARIO'])
export const enumType = pgEnum('type', ['facebook','instagram', 'youtube'])


export const user = pgTable('user',{
  userId: uuid('user_id').primaryKey(),
  email: varchar('email', { length: 80 }).notNull().unique(),
  password: varchar('password', { length: 120 }).notNull(),
  nickname:varchar('nickname',{ length:80 }),
  name: varchar('name', { length:120 }),
  picture: varchar('picture', {length: 120}),
  role: enumRole('role').notNull().default('USUARIO'),
  enabled: boolean('enabled').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'date' })
})
export const log = pgTable('log',{
  logId: uuid('log_id').primaryKey(),
  levelName: varchar('level_name', {length:120}),
  levelCode : integer('level_code'),
  message: varchar('message', {length: 120}),
  type: varchar('type', {length: 80}),
  stack: varchar('stack', {length:240}),
  context: varchar('varchar', {length: 240}).array(),
  pid: integer('pid'),
  time: integer('time'),
  hostname: varchar('hostname', {length: 80}),
  keep: boolean('keep').default(false),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'date' })
})
export const home = pgTable('home',{
  id: uuid('id').primaryKey(),
  picture: varchar('picture',{length:120}),
  title: varchar('title',{length: 80}),
  infoHeader: varchar('info_header', {length: 120}),
  description: varchar('description',{length: 240}),
  enabled: boolean('enabled').notNull().default(true)
})
export const product = pgTable('product',{
  productId: uuid('product_id').primaryKey(),
  picture: varchar('picture',{length:120}),
  title: varchar('title',{length: 80}),
  infoHeader: varchar('info_header', {length: 120}),
  infoBody: varchar('info_body', {length:240}),
  enabled: boolean('enabled').notNull().default(true)
})
export const item = pgTable('item',{
  itemId: uuid('iten_id').primaryKey(),
  productId: uuid('product_id').notNull().references(()=> product.productId),
  picture: varchar('picture',{length:120}),
  text: varchar('text',{length: 120}),
  enabled: boolean('enabled').notNull().default(true)
})
export const image = pgTable('image',{
  id: uuid('id').primaryKey(),
  imageUrl: varchar('image_url', {length:120}).unique()
})
export const media = pgTable('media',{
  id: uuid('id').primaryKey(),
  type: enumType('type').notNull(),
  url: varchar('url', {length:120}).notNull().unique(),
  title: varchar('title', {length:80}),
  text: varchar('text',{length: 120}),
  enabled: boolean('enabled').notNull().default(true)
})
export const work = pgTable('work',{
  id: uuid('id').primaryKey(),
  picture: varchar('picture',{length:120}),
  title: varchar('title',{length: 80}),
  text: varchar('text', {length: 240}),
  enabled: boolean('enabled').notNull().default(true)
})
export const about = pgTable('about',{
  id: uuid('id').primaryKey(),
  picture: varchar('picture',{length:120}),
  title: varchar('title',{length: 80}), 
  text: varchar('text', {length: 240}),
  showImg: boolean('show_img').notNull().default(true),
  enabled: boolean('enabled').notNull().default(true)
})