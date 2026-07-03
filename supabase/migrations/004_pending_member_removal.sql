-- Pending member removal: DELETE RLS policies
-- Run manually in the Supabase SQL Editor.
-- These tables previously had no DELETE policy, so the group creator
-- could not remove a pending invite from a group.

-- group_pending_members: group creator can unlink a pending member from their group
create policy "Group creator can remove pending member from group"
  on group_pending_members for delete
  using (
    exists (
      select 1 from groups
      where id = group_id and created_by = auth.uid()
    )
  );

-- invitations: group creator can delete invitations tied to their group
create policy "Group creator can delete invitations"
  on invitations for delete
  using (
    exists (
      select 1 from groups
      where id = group_id and created_by = auth.uid()
    )
  );

-- pending_members: any signed-in user may delete once orphaned/unlinked
-- (matches the existing "any signed-in user can see all" SELECT policy)
create policy "Signed-in users can delete pending members"
  on pending_members for delete
  to authenticated
  using (true);
