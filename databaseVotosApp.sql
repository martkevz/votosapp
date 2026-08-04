-- DROPS ALL DATABASE:
-- DROP TABLES:

DROP TABLE IF EXISTS profiles CASCADE;
DROP TABLE IF EXISTS participants CASCADE;
DROP TABLE IF EXISTS settings CASCADE;
DROP TABLE IF EXISTS vote_movements CASCADE;
DROP TABLE IF EXISTS audit_logs CASCADE;

-- DROP INDEX:

DROP INDEX IF EXISTS idx_participants_grade CASCADE;
DROP INDEX IF EXISTS idx_vote_movements_participant CASCADE;
DROP INDEX IF EXISTS idx_vote_movements_user CASCADE;
DROP INDEX IF EXISTS idx_vote_movements_created CASCADE;
DROP INDEX IF EXISTS idx_audit_logs_user CASCADE;
DROP INDEX IF EXISTS idx_audit_logs_created CASCADE;

-- DROP ENUMS:
DROP TYPE IF EXISTS movement_type CASCADE;
DROP TYPE IF EXISTS user_role CASCADE;
DROP TYPE IF EXISTS grade CASCADE;

-- DROP VIEWS:
DROP VIEW IF EXISTS participant_ranking CASCADE;

-- DROP TRIGGER FUNCTION:
DROP FUNCTION IF EXISTS update_participant_totals() CASCADE;


---------------------------------------------------------------------------------
-- CREATE EXTENSIONES:
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

---------------------------------------------------------------------------------
-- CREATE ENUMS:
CREATE TYPE movement_type AS ENUM (
    'ADD',
    'SUBTRACT'
);

CREATE TYPE grade AS ENUM (
    '0',
    '1',
    '2',
	'3',
    '4',
	'5',
    '6',
	'7',
    '8',
	'9'
);

---------------------------------------------------------------------------------
-- CREATE TABLES:

-- Extensión de auth.users que es por defecto en supabase. Hace referencia a profesores y directora
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

---------------------------------------------------------------------------------
-- Participants: hace referencia a las reinas y reyes que participan en el concurso.
CREATE TABLE participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255) NOT NULL,
    grade_id grade NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    total_votes INTEGER NOT NULL DEFAULT 0,
    total_amount NUMERIC(12,2) NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_total_votes CHECK (total_votes >= 0),
    CONSTRAINT chk_total_amount CHECK (total_amount >= 0)
);

---------------------------------------------------------------------------------
-- Settings: hace referencia a los precios de los votos.
-- Como solo hay 1 fila, vamos a usar clave/valor

CREATE TABLE settings (
    key VARCHAR(100) PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO settings(key, value)
VALUES ('vote_price', '0.05');

---------------------------------------------------------------------------------
-- Vote_movements: aquí se va guardando los movimientos que se hacen en los votos.
-- como cuando se agregan o restan votos

CREATE TABLE vote_movements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    participant_id UUID NOT NULL REFERENCES participants(id),
    user_id UUID NOT NULL REFERENCES profiles(id),
    movement_type movement_type NOT NULL,
    votes INTEGER NOT NULL,
    amount NUMERIC(12,2) NOT NULL,
    reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT chk_votes_positive CHECK (votes > 0),
    CONSTRAINT chk_amount_positive CHECK (amount >= 0)
);

---------------------------------------------------------------------------------
-- Audit_logs: para llevar auditoria de qué cosas se hacen
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id),
    action VARCHAR(100) NOT NULL,
    entity VARCHAR(100) NOT NULL,
    entity_id UUID,
    details JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

---------------------------------------------------------------------------------
-- INDEX:

CREATE INDEX idx_participants_grade
ON participants(grade_id);

CREATE INDEX idx_vote_movements_participant
ON vote_movements(participant_id);

CREATE INDEX idx_vote_movements_user
ON vote_movements(user_id);

CREATE INDEX idx_vote_movements_created
ON vote_movements(created_at);

CREATE INDEX idx_audit_logs_user
ON audit_logs(user_id);

CREATE INDEX idx_audit_logs_created
ON audit_logs(created_at);

---------------------------------------------------------------------------------
-- TRIGGERS:

-- Esta función trigger actualiza de forma automatica la cantidad de votos y 
-- el dinero total recaudado.

CREATE OR REPLACE FUNCTION update_participant_totals()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN

    IF NEW.movement_type = 'ADD' THEN

        UPDATE participants
        SET
            total_votes = total_votes + NEW.votes,
            total_amount = total_amount + NEW.amount
        WHERE id = NEW.participant_id;

    ELSIF NEW.movement_type = 'SUBTRACT' THEN

        UPDATE participants
        SET
            total_votes = total_votes - NEW.votes,
            total_amount = total_amount - NEW.amount
        WHERE id = NEW.participant_id;

    END IF;

    RETURN NEW;

END;
$$;

-- El trigger que ejecuta la función anterior:
CREATE TRIGGER trg_update_participant_totals
AFTER INSERT ON vote_movements
FOR EACH ROW
EXECUTE FUNCTION update_participant_totals();

---------------------------------------------------------------------------------
-- VIEWS:

-- Para ver el ranking
CREATE VIEW participant_ranking AS
SELECT
    p.id,
    p.full_name,
    p.total_votes,
    p.total_amount
FROM participants p
WHERE p.active = TRUE
ORDER BY p.total_votes DESC;

-- Para probar la view:
-- SELECT * FROM participant_ranking;

---------------------------------------------------------------------
-- Trigger para que al momento de crear un usuario
-- se agregue automaticamente en la tabla profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN

    INSERT INTO public.profiles
    (
        id,
        full_name,
        email
    )
    VALUES
    (
        NEW.id,
        COALESCE(
            NEW.raw_user_meta_data ->> 'full_name',
            'Administrador'
        ),
        NEW.email
    );

    RETURN NEW;

END;
$$;

-- El trigger como tal:
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();

------------------------------

ALTER TABLE participants ENABLE ROW LEVEL SECURITY;

ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

ALTER TABLE vote_movements ENABLE ROW LEVEL SECURITY;

ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

---------------------------------------------------
CREATE POLICY "Public can view participants"
ON participants
FOR SELECT
TO anon, authenticated
USING (true);

-----------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_active_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.profiles
        WHERE id = auth.uid()
        AND active = true
    );
$$;

------------------------------------------------------
CREATE POLICY "Admins can insert participants"
ON public.participants
FOR INSERT
TO authenticated
WITH CHECK (
    public.is_active_admin()
);

-------------------------------------------------------
CREATE POLICY "Admins can update participants"
ON public.participants
FOR UPDATE
TO authenticated
USING (
    public.is_active_admin()
)
WITH CHECK (
    public.is_active_admin()
);

-----------------------------------------------------------
CREATE POLICY "Admins can delete participants"
ON public.participants
FOR DELETE
TO authenticated
USING (
    public.is_active_admin()
);

------------------------------------------------------------------
CREATE POLICY "Public can view settings"
ON public.settings
FOR SELECT
TO anon, authenticated
USING (true);

-------------------------------------------------------------------
CREATE POLICY "Admins can update settings"
ON public.settings
FOR UPDATE
TO authenticated
USING (
    public.is_active_admin()
)
WITH CHECK (
    public.is_active_admin()
);

------------------------------------------------------------------
CREATE POLICY "Admins can view vote movements"
ON public.vote_movements
FOR SELECT
TO authenticated
USING (
    public.is_active_admin()
);

----------------------------------------------------------------
CREATE POLICY "Admins can insert vote movements"
ON public.vote_movements
FOR INSERT
TO authenticated
WITH CHECK (
    public.is_active_admin()
);

-----------------------------------------------------------
CREATE POLICY "Admins can view profiles"
ON public.profiles
FOR SELECT
TO authenticated
USING (
    public.is_active_admin()
);

--------------------------------------------------------
CREATE POLICY "Admins can view audit logs"
ON public.audit_logs
FOR SELECT
TO authenticated
USING (
    public.is_active_admin()
);

------------------------------------------------------
