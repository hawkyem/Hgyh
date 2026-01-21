/*
  # إنشاء جداول منتجات وطلبات شركة القوة الخضراء

  ## الجداول الجديدة
  
  ### 1. جدول `products` (المنتجات)
  يحتوي على جميع المنتجات المتاحة (بطاريات، ألواح شمسية، محولات)
  - `id` - معرف فريد (UUID، مفتاح أساسي)
  - `name` - اسم المنتج (نص، مطلوب)
  - `category` - فئة المنتج (بطارية، لوح شمسي، محول)
  - `description` - وصف المنتج
  - `price` - السعر (رقم عشري)
  - `image_url` - رابط صورة المنتج
  - `specifications` - المواصفات الفنية (JSON)
  - `stock` - الكمية المتوفرة
  - `is_active` - حالة المنتج (نشط/غير نشط)
  - `created_at` - تاريخ الإضافة
  - `updated_at` - تاريخ آخر تحديث

  ### 2. جدول `customers` (العملاء)
  معلومات العملاء المسجلين
  - `id` - معرف فريد (UUID)
  - `name` - اسم العميل
  - `email` - البريد الإلكتروني
  - `phone` - رقم الهاتف
  - `address` - العنوان
  - `city` - المدينة
  - `created_at` - تاريخ التسجيل

  ### 3. جدول `orders` (الطلبات)
  طلبات العملاء
  - `id` - معرف فريد (UUID)
  - `customer_id` - معرف العميل
  - `total_amount` - إجمالي المبلغ
  - `status` - حالة الطلب (جديد، قيد المعالجة، مكتمل، ملغي)
  - `notes` - ملاحظات
  - `created_at` - تاريخ الطلب
  - `updated_at` - تاريخ آخر تحديث

  ### 4. جدول `order_items` (عناصر الطلب)
  المنتجات المطلوبة في كل طلب
  - `id` - معرف فريد (UUID)
  - `order_id` - معرف الطلب
  - `product_id` - معرف المنتج
  - `quantity` - الكمية
  - `unit_price` - سعر الوحدة
  - `subtotal` - المجموع الفرعي

  ### 5. جدول `contact_messages` (رسائل التواصل)
  رسائل العملاء من صفحة الاتصال
  - `id` - معرف فريد (UUID)
  - `name` - اسم المرسل
  - `email` - البريد الإلكتروني
  - `phone` - رقم الهاتف
  - `message` - نص الرسالة
  - `is_read` - حالة القراءة
  - `created_at` - تاريخ الإرسال

  ## الأمان
  - تمكين RLS على جميع الجداول
  - السماح بالقراءة العامة للمنتجات النشطة
  - السماح للجميع بإرسال رسائل التواصل
  - تقييد العمليات الإدارية (إضافة/تعديل/حذف) للمستخدمين المصادق عليهم فقط

  ## ملاحظات مهمة
  1. جميع الجداول محمية بـ RLS
  2. المنتجات متاحة للقراءة العامة
  3. الطلبات والعملاء محمية
  4. رسائل التواصل يمكن إضافتها من قبل الجميع
  5. العمليات الإدارية تتطلب المصادقة
*/

-- إنشاء جدول المنتجات
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL CHECK (category IN ('battery', 'solar_panel', 'inverter')),
  description text,
  price decimal(10,2) NOT NULL DEFAULT 0,
  image_url text,
  specifications jsonb DEFAULT '{}',
  stock integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- إنشاء جدول العملاء
CREATE TABLE IF NOT EXISTS customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text NOT NULL,
  address text,
  city text,
  created_at timestamptz DEFAULT now()
);

-- إنشاء جدول الطلبات
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid REFERENCES customers(id) ON DELETE CASCADE,
  total_amount decimal(10,2) NOT NULL DEFAULT 0,
  status text DEFAULT 'new' CHECK (status IN ('new', 'processing', 'completed', 'cancelled')),
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- إنشاء جدول عناصر الطلب
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  quantity integer NOT NULL DEFAULT 1,
  unit_price decimal(10,2) NOT NULL,
  subtotal decimal(10,2) NOT NULL
);

-- إنشاء جدول رسائل التواصل
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- إنشاء الفهارس لتحسين الأداء
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_is_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_orders_customer_id ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_contact_messages_is_read ON contact_messages(is_read);

-- تمكين RLS على جميع الجداول
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- سياسات المنتجات: القراءة متاحة للجميع للمنتجات النشطة
CREATE POLICY "المنتجات النشطة متاحة للقراءة للجميع"
  ON products FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "المشرفون يمكنهم قراءة جميع المنتجات"
  ON products FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "المشرفون يمكنهم إضافة منتجات"
  ON products FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "المشرفون يمكنهم تحديث المنتجات"
  ON products FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "المشرفون يمكنهم حذف المنتجات"
  ON products FOR DELETE
  TO authenticated
  USING (true);

-- سياسات العملاء: القراءة والتعديل للمشرفين فقط
CREATE POLICY "المشرفون يمكنهم قراءة العملاء"
  ON customers FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "المشرفون يمكنهم إضافة عملاء"
  ON customers FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "المشرفون يمكنهم تحديث العملاء"
  ON customers FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "المشرفون يمكنهم حذف العملاء"
  ON customers FOR DELETE
  TO authenticated
  USING (true);

-- سياسات الطلبات: للمشرفين فقط
CREATE POLICY "المشرفون يمكنهم قراءة الطلبات"
  ON orders FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "المشرفون يمكنهم إضافة طلبات"
  ON orders FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "المشرفون يمكنهم تحديث الطلبات"
  ON orders FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "المشرفون يمكنهم حذف الطلبات"
  ON orders FOR DELETE
  TO authenticated
  USING (true);

-- سياسات عناصر الطلب: للمشرفين فقط
CREATE POLICY "المشرفون يمكنهم قراءة عناصر الطلب"
  ON order_items FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "المشرفون يمكنهم إضافة عناصر طلب"
  ON order_items FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "المشرفون يمكنهم تحديث عناصر الطلب"
  ON order_items FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "المشرفون يمكنهم حذف عناصر الطلب"
  ON order_items FOR DELETE
  TO authenticated
  USING (true);

-- سياسات رسائل التواصل: الجميع يمكنهم الإضافة، المشرفون يمكنهم القراءة
CREATE POLICY "الجميع يمكنهم إرسال رسائل تواصل"
  ON contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "المشرفون يمكنهم قراءة رسائل التواصل"
  ON contact_messages FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "المشرفون يمكنهم تحديث رسائل التواصل"
  ON contact_messages FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "المشرفون يمكنهم حذف رسائل التواصل"
  ON contact_messages FOR DELETE
  TO authenticated
  USING (true);

-- إدراج بيانات تجريبية للمنتجات
INSERT INTO products (name, category, description, price, specifications, stock, image_url) VALUES
  ('بطارية ليثيوم 200 أمبير', 'battery', 'بطارية ليثيوم عالية الجودة بسعة 200 أمبير', 5000.00, '{"capacity": "200Ah", "voltage": "12V", "type": "Lithium", "warranty": "5 years"}', 50, 'https://images.pexels.com/photos/414628/pexels-photo-414628.jpeg'),
  ('بطارية جل 150 أمبير', 'battery', 'بطارية جل موثوقة بسعة 150 أمبير', 3500.00, '{"capacity": "150Ah", "voltage": "12V", "type": "Gel", "warranty": "3 years"}', 30, 'https://images.pexels.com/photos/9800024/pexels-photo-9800024.jpeg'),
  ('لوح شمسي 550 واط', 'solar_panel', 'لوح شمسي عالي الكفاءة 550 واط', 1200.00, '{"power": "550W", "efficiency": "22%", "warranty": "25 years"}', 100, 'https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg'),
  ('لوح شمسي 450 واط', 'solar_panel', 'لوح شمسي 450 واط مع ضمان طويل', 950.00, '{"power": "450W", "efficiency": "21%", "warranty": "25 years"}', 80, 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg'),
  ('محول 5000 واط هجين', 'inverter', 'محول هجين بقدرة 5000 واط مع MPPT', 4500.00, '{"power": "5000W", "type": "Hybrid", "voltage": "48V", "features": ["MPPT", "LCD Display"]}', 25, 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg'),
  ('محول 3000 واط', 'inverter', 'محول أون جريد 3000 واط', 3200.00, '{"power": "3000W", "type": "On-Grid", "voltage": "24V", "features": ["WiFi Monitoring"]}', 40, 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg')
ON CONFLICT DO NOTHING;
