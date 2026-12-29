create type public.app_role as enum ('admin');
create table public.user_roles (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, role public.app_role not null, unique(user_id,role));
grant select on public.user_roles to authenticated; grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Read own role" on public.user_roles for select to authenticated using(user_id=(select auth.uid()));
create function public.has_role(_user_id uuid,_role public.app_role) returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.user_roles where user_id=_user_id and role=_role) $$;
revoke execute on function public.has_role(uuid,public.app_role) from public,anon;
grant execute on function public.has_role(uuid,public.app_role) to authenticated,service_role;
create table public.assessment_questions (id uuid primary key default gen_random_uuid(), prompt text not null check(length(prompt) between 1 and 500), options jsonb not null check(jsonb_array_length(options)=4), correct integer not null check(correct between 0 and 3), question_group text not null check(question_group in ('basic','deeper')), explanation text not null check(length(explanation) between 1 and 2000), position integer not null default 100, created_at timestamptz not null default now());
grant select on public.assessment_questions to anon;
grant select,insert,update,delete on public.assessment_questions to authenticated;
grant all on public.assessment_questions to service_role;
alter table public.assessment_questions enable row level security;
create policy "Public learning questions" on public.assessment_questions for select to anon,authenticated using(true);
create policy "Editors add questions" on public.assessment_questions for insert to authenticated with check((select public.has_role((select auth.uid()),'admin')));
create policy "Editors update questions" on public.assessment_questions for update to authenticated using((select public.has_role((select auth.uid()),'admin'))) with check((select public.has_role((select auth.uid()),'admin')));
create policy "Editors delete questions" on public.assessment_questions for delete to authenticated using((select public.has_role((select auth.uid()),'admin')));
create index assessment_questions_position_idx on public.assessment_questions(position,id);
insert into public.assessment_questions(prompt,options,correct,question_group,explanation,position) values
('Which action comes first in the waste hierarchy?','["Recycle everything","Prevent waste in the first place","Send waste to landfill","Burn waste"]',1,'basic','Prevention comes before reuse, recycling, recovery and disposal. The best waste is waste we never create.',1),
('What should you do with food scraps when suitable facilities are available?','["Mix them with glass","Put them in a river","Compost them","Burn them at home"]',2,'basic','Composting turns suitable organic waste into a useful soil amendment.',2),
('Why should recyclables be kept free of food residue?','["To reduce contamination","To make them heavier","To change their colour","To stop all recycling"]',0,'basic','Food residue can contaminate other materials and make recycling harder. Follow your local collection rules.',3),
('Where should an old laptop go?','["An ordinary litter bin","An approved e-waste collection point","A compost pile","A stormwater drain"]',1,'basic','Electronics contain valuable materials and potentially hazardous substances. Use an approved e-waste collection service.',4),
('What is the main aim of a circular economy?','["Use materials once","Increase landfill capacity","Keep products and materials in use","Replace reuse with disposal"]',2,'deeper','Circular approaches design out waste and keep products and materials in use through repair, reuse and recovery.',5),
('What does extended producer responsibility ask producers to do?','["Share responsibility for products after use","Ignore packaging waste","Only reduce prices","Make all waste biodegradable"]',0,'deeper','Extended producer responsibility makes producers responsible for aspects of the post-consumer stage of their products.',6),
('Why include informal reclaimers in waste-system planning?','["They replace all municipal services","They only collect food","They do not influence recycling","They recover materials and have practical expertise"]',3,'deeper','Reclaimers recover valuable materials. Inclusive planning recognises their contribution, expertise and livelihoods.',7),
('Which measure best compares two waste-prevention projects?','["The colour of their bins","Material avoided and impacts across the life cycle","The number of posters printed","Only the size of a landfill"]',1,'deeper','Measure the waste prevented and consider environmental impacts across production, use and end of life.',8);