DROP POLICY IF EXISTS "Anyone can submit admission" ON public.admissions;
CREATE POLICY "Anyone can submit admission" ON public.admissions
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    status = 'pending'
    AND btrim(parent_name) <> '' AND char_length(parent_name) <= 100
    AND btrim(child_name) <> '' AND char_length(child_name) <= 100
    AND char_length(email) <= 255 AND email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    AND phone ~ '^[-0-9+() .]{7,20}$'
    AND program IN ('Nursery', 'LKG', 'UKG', 'Class I-V', 'Class VI-VIII', 'Class IX-X')
    AND (date_of_birth IS NULL OR date_of_birth <= CURRENT_DATE)
    AND (notes IS NULL OR char_length(notes) <= 500)
  );

DROP POLICY IF EXISTS "Anyone can insert inquiries" ON public.inquiries;
CREATE POLICY "Anyone can insert inquiries" ON public.inquiries
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    status = 'new'
    AND btrim(parent_name) <> '' AND char_length(parent_name) <= 100
    AND char_length(email) <= 255 AND email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    AND (phone IS NULL OR (char_length(phone) <= 20 AND phone ~ '^[-0-9+() .]{7,20}$'))
    AND (child_name IS NULL OR char_length(child_name) <= 100)
    AND (child_age IS NULL OR char_length(child_age) <= 50)
    AND message IS NOT NULL AND btrim(message) <> '' AND char_length(message) <= 1000
  );

DROP POLICY IF EXISTS "Anyone can log engagement" ON public.chatbot_engagements;
CREATE POLICY "Anyone can log engagement" ON public.chatbot_engagements
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    event_type = 'opened'
    AND page_path LIKE '/%'
    AND char_length(page_path) <= 2048
    AND (user_agent IS NULL OR char_length(user_agent) <= 500)
  );

DROP POLICY IF EXISTS "Anyone can read content" ON public.site_content;
DROP POLICY IF EXISTS "Admins can manage content" ON public.site_content;
CREATE POLICY "Anyone can read public content" ON public.site_content
  FOR SELECT TO anon
  USING (
    section IN ('about', 'admissions', 'chatbot', 'contact', 'faq', 'hero', 'marquee', 'navbar', 'programs', 'settings', 'stats')
    AND NOT (section = 'contact' AND key = 'notification_email')
  );
CREATE POLICY "Users can read public content and admins all content" ON public.site_content
  FOR SELECT TO authenticated
  USING (
    (select public.has_role((select auth.uid()), 'admin'::public.app_role))
    OR (
      section IN ('about', 'admissions', 'chatbot', 'contact', 'faq', 'hero', 'marquee', 'navbar', 'programs', 'settings', 'stats')
      AND NOT (section = 'contact' AND key = 'notification_email')
    )
  );
CREATE POLICY "Admins can insert content" ON public.site_content
  FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE POLICY "Admins can update content" ON public.site_content
  FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE POLICY "Admins can delete content" ON public.site_content
  FOR DELETE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));