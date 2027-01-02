REVOKE UPDATE ON TABLE public.quote_requests FROM PUBLIC, anon, authenticated;
GRANT UPDATE (status) ON TABLE public.quote_requests TO authenticated;