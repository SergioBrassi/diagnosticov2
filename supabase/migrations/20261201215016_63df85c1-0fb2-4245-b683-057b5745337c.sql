-- 1. public.get_user_primary_clinic(_user_id uuid)
CREATE OR REPLACE FUNCTION public.get_user_primary_clinic(_user_id uuid)
RETURNS uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT clinica_id
  FROM public.clinic_staff
  WHERE user_id = _user_id
    AND (
      _user_id = auth.uid()
      OR auth.role() = 'service_role'
    )
  ORDER BY created_at ASC
  LIMIT 1
$$;

REVOKE ALL ON FUNCTION public.get_user_primary_clinic(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_user_primary_clinic(uuid) TO authenticated, service_role;

-- 2. public.is_super_admin(_user_id uuid)
CREATE OR REPLACE FUNCTION public.is_super_admin(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = 'super_admin'
      AND (
        _user_id = auth.uid()
        OR auth.role() = 'service_role'
      )
  )
$$;

REVOKE ALL ON FUNCTION public.is_super_admin(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_super_admin(uuid) TO authenticated, service_role;

-- 3. public.has_role(_user_id uuid, _role public.app_role)
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
      AND (
        _user_id = auth.uid()
        OR auth.role() = 'service_role'
      )
  )
$$;

REVOKE ALL ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

-- 4. public.has_clinic_access(_user_id uuid, _clinica_id uuid)
CREATE OR REPLACE FUNCTION public.has_clinic_access(_user_id uuid, _clinica_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.clinic_staff
    WHERE user_id = _user_id
      AND clinica_id = _clinica_id
      AND (
        _user_id = auth.uid()
        OR auth.role() = 'service_role'
      )
  )
$$;

REVOKE ALL ON FUNCTION public.has_clinic_access(uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_clinic_access(uuid, uuid) TO authenticated, service_role;