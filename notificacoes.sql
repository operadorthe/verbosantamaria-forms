-- Rode UMA vez no SQL Editor do Supabase (pode rodar de novo). Antes, rode o seguranca.sql.
create extension if not exists pg_net;

create table if not exists public.push_subs (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  endpoint text not null unique, p256dh text not null, auth text not null,
  pagina text not null default 'lideranca.html', created_at timestamptz not null default now());
alter table public.push_subs enable row level security;
revoke all on public.push_subs from anon, authenticated;  -- sem acesso direto; só pelas funções abaixo

create or replace function public.salvar_push(p_endpoint text, p_p256dh text, p_auth text, p_pagina text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_member() then raise exception 'Sem permissão.'; end if;
  if p_endpoint !~ '^https://' or length(p_endpoint) > 1000 or length(p_p256dh) > 200 or length(p_auth) > 100 then raise exception 'Dados inválidos.'; end if;
  insert into public.push_subs (user_id, endpoint, p256dh, auth, pagina)
    values (auth.uid(), p_endpoint, p_p256dh, p_auth, case when p_pagina = 'admin.html' and public.is_admin() then 'admin.html' else 'lideranca.html' end)
  on conflict (endpoint) do update set user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth, pagina = excluded.pagina;
end $$;
create or replace function public.remover_push(p_endpoint text) returns void
language sql security definer set search_path = public as
$$ delete from public.push_subs where endpoint = p_endpoint and user_id = (select auth.uid()) $$;
revoke all on function public.salvar_push(text, text, text, text), public.remover_push(text) from public, anon;
grant execute on function public.salvar_push(text, text, text, text), public.remover_push(text) to authenticated;

-- Quando uma resposta chega, chama a função "notificar". Se der erro, o envio do formulário NÃO é afetado.
create or replace function public.avisar_nova_resposta() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
begin
  begin
    perform net.http_post(
      url := 'https://eaophurbindippbjhbxk.supabase.co/functions/v1/notificar',
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-webhook-secret', 'CWmClgzX9AJ1uaDNo1l_Vs8zM4-J7GL_yjVfm-idgO8'),
      body := jsonb_build_object('id', new.id),
      timeout_milliseconds := 5000);
  exception when others then null;
  end;
  return null;
end $$;
drop trigger if exists resposta_nova_aviso on public.responses;
create trigger resposta_nova_aviso after insert on public.responses for each row execute function public.avisar_nova_resposta();
