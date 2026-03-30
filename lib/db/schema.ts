import {
  pgTable,
  text,
  timestamp,
  boolean,
  uuid,
  integer,
  jsonb,
  pgEnum,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const roleEnum = pgEnum('role', ['user', 'admin']);
export const activityTypeEnum = pgEnum('activity_type', [
  'auth.signup',
  'auth.signin',
  'auth.signout',
  'project.create',
  'project.update',
  'project.delete',
  'screen.create',
  'screen.update',
  'screen.delete',
  'element.create',
  'element.update',
  'element.delete',
]);

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').unique().notNull(),
  name: text('name'),
  password_hash: text('password_hash'),
  role: roleEnum('role').default('user').notNull(),
  email_verified: timestamp('email_verified'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const projects = pgTable('projects', {
  id: uuid('id').primaryKey().defaultRandom(),
  user_id: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  description: text('description'),
  slug: text('slug').notNull(),
  status: text('status').default('draft').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const screens = pgTable('screens', {
  id: uuid('id').primaryKey().defaultRandom(),
  project_id: uuid('project_id').notNull().references(() => projects.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  width: integer('width').default(1920).notNull(),
  height: integer('height').default(1080).notNull(),
  background: text('background').default('#ffffff').notNull(),
  order: integer('order').default(0).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const elements = pgTable('elements', {
  id: uuid('id').primaryKey().defaultRandom(),
  screen_id: uuid('screen_id').notNull().references(() => screens.id, { onDelete: 'cascade' }),
  type: text('type').notNull(),
  name: text('name'),
  x: integer('x').default(0).notNull(),
  y: integer('y').default(0).notNull(),
  width: integer('width').default(100).notNull(),
  height: integer('height').default(100).notNull(),
  rotation: integer('rotation').default(0).notNull(),
  opacity: integer('opacity').default(100).notNull(),
  properties: jsonb('properties').$type<Record<string, any>>(),
  styles: jsonb('styles').$type<Record<string, any>>(),
  order: integer('order').default(0).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const logic_flows = pgTable('logic_flows', {
  id: uuid('id').primaryKey().defaultRandom(),
  project_id: uuid('project_id').notNull().references(() => projects.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  description: text('description'),
  config: jsonb('config').$type<Record<string, any>>(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const logic_nodes = pgTable('logic_nodes', {
  id: uuid('id').primaryKey().defaultRandom(),
  flow_id: uuid('flow_id').notNull().references(() => logic_flows.id, { onDelete: 'cascade' }),
  type: text('type').notNull(),
  label: text('label'),
  x: integer('x').default(0).notNull(),
  y: integer('y').default(0).notNull(),
  config: jsonb('config').$type<Record<string, any>>(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const logic_edges = pgTable('logic_edges', {
  id: uuid('id').primaryKey().defaultRandom(),
  flow_id: uuid('flow_id').notNull().references(() => logic_flows.id, { onDelete: 'cascade' }),
  source_id: uuid('source_id').notNull().references(() => logic_nodes.id, { onDelete: 'cascade' }),
  target_id: uuid('target_id').notNull().references(() => logic_nodes.id, { onDelete: 'cascade' }),
  source_handle: text('source_handle'),
  target_handle: text('target_handle'),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

export const code_versions = pgTable('code_versions', {
  id: uuid('id').primaryKey().defaultRandom(),
  project_id: uuid('project_id').notNull().references(() => projects.id, { onDelete: 'cascade' }),
  version: integer('version').default(1).notNull(),
  language: text('language').default('tsx').notNull(),
  code: text('code').notNull(),
  metadata: jsonb('metadata').$type<Record<string, any>>(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

export const project_configs = pgTable('project_configs', {
  id: uuid('id').primaryKey().defaultRandom(),
  project_id: uuid('project_id').unique().notNull().references(() => projects.id, { onDelete: 'cascade' }),
  config: jsonb('config').$type<Record<string, any>>(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

export const collaborators = pgTable('collaborators', {
  id: uuid('id').primaryKey().defaultRandom(),
  project_id: uuid('project_id').notNull().references(() => projects.id, { onDelete: 'cascade' }),
  user_id: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  role: text('role').default('editor').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

export const activity_logs = pgTable('activity_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  user_id: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  action: activityTypeEnum('action').notNull(),
  resource_type: text('resource_type').notNull(),
  resource_id: uuid('resource_id'),
  metadata: jsonb('metadata').$type<Record<string, any>>(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  projects: many(projects),
  collaborators: many(collaborators),
  activity_logs: many(activity_logs),
}));

export const projectsRelations = relations(projects, ({ one, many }) => ({
  user: one(users, {
    fields: [projects.user_id],
    references: [users.id],
  }),
  screens: many(screens),
  logic_flows: many(logic_flows),
  code_versions: many(code_versions),
  project_configs: many(project_configs),
  collaborators: many(collaborators),
}));

export const screensRelations = relations(screens, ({ one, many }) => ({
  project: one(projects, {
    fields: [screens.project_id],
    references: [projects.id],
  }),
  elements: many(elements),
}));

export const elementsRelations = relations(elements, ({ one }) => ({
  screen: one(screens, {
    fields: [elements.screen_id],
    references: [screens.id],
  }),
}));

export const logic_flowsRelations = relations(logic_flows, ({ one, many }) => ({
  project: one(projects, {
    fields: [logic_flows.project_id],
    references: [projects.id],
  }),
  nodes: many(logic_nodes),
  edges: many(logic_edges),
}));

export const logic_nodesRelations = relations(logic_nodes, ({ one, many }) => ({
  flow: one(logic_flows, {
    fields: [logic_nodes.flow_id],
    references: [logic_flows.id],
  }),
  outgoing_edges: many(logic_edges),
}));

export const logic_edgesRelations = relations(logic_edges, ({ one }) => ({
  flow: one(logic_flows, {
    fields: [logic_edges.flow_id],
    references: [logic_flows.id],
  }),
  source: one(logic_nodes, {
    fields: [logic_edges.source_id],
    references: [logic_nodes.id],
  }),
  target: one(logic_nodes, {
    fields: [logic_edges.target_id],
    references: [logic_nodes.id],
  }),
}));

export const code_versionsRelations = relations(code_versions, ({ one }) => ({
  project: one(projects, {
    fields: [code_versions.project_id],
    references: [projects.id],
  }),
}));

export const project_configsRelations = relations(project_configs, ({ one }) => ({
  project: one(projects, {
    fields: [project_configs.project_id],
    references: [projects.id],
  }),
}));

export const collaboratorsRelations = relations(collaborators, ({ one }) => ({
  project: one(projects, {
    fields: [collaborators.project_id],
    references: [projects.id],
  }),
  user: one(users, {
    fields: [collaborators.user_id],
    references: [users.id],
  }),
}));

export const activity_logsRelations = relations(activity_logs, ({ one }) => ({
  user: one(users, {
    fields: [activity_logs.user_id],
    references: [users.id],
  }),
}));
