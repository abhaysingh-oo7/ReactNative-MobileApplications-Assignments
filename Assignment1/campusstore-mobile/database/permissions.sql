-- Assignment 8: Read-Only Data API Grants & RLS Policies

-- 1. Schema usage for client roles
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- 2. Revoke all write privileges explicitly, then grant SELECT only
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.category FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.products FROM anon, authenticated;

GRANT SELECT ON public.category TO anon, authenticated;
GRANT SELECT ON public.products TO anon, authenticated;

-- 3. Ensure RLS remains enabled on both tables
ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- 4. Drop existing policies if re-running to avoid duplicates
DROP POLICY IF EXISTS "Public read access for categories" ON public.category;
DROP POLICY IF EXISTS "Public read access for available products" ON public.products;

-- 5. Create read-only RLS SELECT policies
CREATE POLICY "Public read access for categories"
  ON public.category
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read access for available products"
  ON public.products
  FOR SELECT
  TO anon, authenticated
  USING (is_available = true);

-- 6. Verification queries (inspect actual privileges and active RLS policies)
SELECT grantee, table_name, privilege_type
FROM information_schema.role_table_grants
WHERE table_schema = 'public'
  AND table_name IN ('category', 'products')
  AND grantee IN ('anon', 'authenticated')
ORDER BY table_name, grantee, privilege_type;

SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename IN ('category', 'products');