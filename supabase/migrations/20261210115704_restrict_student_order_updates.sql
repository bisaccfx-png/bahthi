create function private.guard_student_order_update()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if current_user = 'authenticated' and not private.is_staff() then
    if (to_jsonb(new) - array['attachment_path', 'attachment_name'])
       is distinct from (to_jsonb(old) - array['attachment_path', 'attachment_name']) then
      raise exception 'Students can only update order attachments' using errcode = '42501';
    end if;

    if new.attachment_path is distinct from old.attachment_path
       and new.attachment_path is not null
       and split_part(new.attachment_path, '/', 1) is distinct from (select auth.uid())::text then
      raise exception 'The attachment must be in the student folder' using errcode = '42501';
    end if;
  end if;

  return new;
end;
$$;

revoke execute on function private.guard_student_order_update() from public, anon;

create trigger trg_guard_student_order_update
before update on public.research_orders
for each row execute function private.guard_student_order_update();
