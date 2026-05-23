-- Create the 'categories' table
CREATE TABLE IF NOT EXISTS public.categories (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create the 'expenses' table
CREATE TABLE IF NOT EXISTS public.expenses (
    id SERIAL PRIMARY KEY,
    amount NUMERIC(10, 2) NOT NULL,
    description TEXT,
    category_id INTEGER REFERENCES public.categories(id),
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Set up Row Level Security (RLS) policies
-- Note: Adjust these depending on user authentication setup.
-- Assuming anon access is needed for this example, or RLS is disabled if no auth is in place.
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Enable read access for all users" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all users" ON public.categories FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update access for all users" ON public.categories FOR UPDATE USING (true);
CREATE POLICY "Enable delete access for all users" ON public.categories FOR DELETE USING (true);

CREATE POLICY "Enable read access for all users" ON public.expenses FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all users" ON public.expenses FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update access for all users" ON public.expenses FOR UPDATE USING (true);
CREATE POLICY "Enable delete access for all users" ON public.expenses FOR DELETE USING (true);

-- Insert some default categories
INSERT INTO public.categories (name) VALUES ('Software'), ('Hardware'), ('Marketing'), ('Office Supplies'), ('Travel') ON CONFLICT DO NOTHING;