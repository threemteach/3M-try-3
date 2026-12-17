alter table public.projects
  add column if not exists desktop_preview_path text not null default '',
  add column if not exists mobile_preview_path text not null default '';
