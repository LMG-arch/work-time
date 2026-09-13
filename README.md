# 上班日历

一款简洁实用的上班/下班打卡提醒日历应用，支持桌面端（Electron）和安卓端（Capacitor）。

## 功能特性

### 日历视图
- 每月日历展示，支持上下月切换和触摸滑动
- 每日显示农历（初一显示月名，其他显示日名）
- 月份标题显示天干地支+生肖年+农历月名
- 每日状态标记：上班、休息、出差
- 8 种颜色标记，自定义标签（最多 8 个，含加班/迟到/远程/外勤等快捷标签）
- 备注记录，每日待办事项
- 中国法定节假日和调休日自动识别（2025-2027）
- 点击已选中的日期可收起详情面板

### 打卡提醒
- 4 个默认提醒：上班打卡 (08:30)、午休下班 (12:00)、下午上班 (13:30)、下班打卡 (17:30)
- 自定义提醒时间和标签名称
- 手动确认打卡，一键完成
- 打卡记录历史查看（最近 7 天）
- 日历单元格打卡状态指示

### 通知推送
- **桌面端**：Electron 原生通知，点击即可确认打卡
- **安卓端**：Capacitor 本地通知推送，支持后台提醒
- **通知渠道**：Android 8+ 创建高优先级通知渠道，确保提醒可见
- **权限引导**：通知权限被拒时提示用户前往系统设置开启

### 待办管理
- 指定日期待办（支持公历/农历选择）
- 每周重复待办（按星期几），支持当日完成状态切换
- 待办完成状态追踪
- **待办提醒**：为待办设置提醒时间，支持以下选项：
  - 不提醒
  - 准时提醒
  - 提前 5/10/15/30/60 分钟提醒
  - 提前 2 小时 / 提前 1 天提醒
  - 自定义提醒时间点（如 09:00）
- 待办列表显示提醒标识

### 月度统计
- 上班/休息/出差天数统计
- 可视化比例条
- 标签使用频率统计
- 节假日信息汇总

### 好友圈
- 发布文字+图片动态，好友可见（也可以自己使用，不用加好友，当自己的树洞）
- 点赞、评论互动
- 好友申请 / 同意 / 拒绝
- 个人主页，简单数字ID分享（从1开始）
- 数据通过 Supabase 免费云服务同步
- 图片通过 Supabase Storage 存储（免费1GB）
- **本地缓存**：好友动态秒开，后台静默刷新
- **管理员重置**：数字ID为1的用户可重置服务器全部数据（所有用户），其他用户不显示此功能
- **回收站**：重置的数据移入回收站，管理员可恢复或永久删除

### 数据同步
- 日历、待办、提醒等本地数据可同步到 Supabase 云端
- 可选功能，需在设置中手动开启并配置 Supabase 服务
- **多端同步**：登录同一账号，多台设备共享数据
- 开启自动同步后，每次数据变更自动上传云端
- 登录时自动从云端拉取最新数据

### 设置
- **账号注册/登录**：用户名+密码注册，数据绑定账号，换设备登录即可恢复
- 数据导出（JSON 格式）
- 数据导入
- **14 种主题风格**：可折叠收起，点击标题展开
- **导航栏自定义**：可关闭好友圈、统计等功能入口
- 开机自启开关（桌面端）
- 好友圈服务配置
- 数据同步开关与手动同步（登录同一账号自动多端同步）
- **应用更新**：安卓端支持应用内检查更新，自动检测新版本并引导下载安装

### 打卡页面
- **喝水记录**：每日喝水打卡，支持 +/- 按钮计数，记录每日饮水量
- **更多状态类型**：上班、休息、出差、请假、年假、病假、事假（休息日自动跳过打卡提醒）
- **标签自动补全**：输入标签时自动显示历史标签建议，支持 Tab 键快速补全

### 待办管理（增强）
- **待办编辑**：支持编辑已有待办内容，无需删除重建
- **农历待办**：支持按农历日期设置待办，适合传统节日提醒

### 好友圈（增强）
- **下拉刷新**：下拉触发刷新，松手加载最新动态
- **无限滚动**：滑到底部自动加载更多历史动态
- **好友申请红点**：好友标签显示未处理申请数量

## 界面导航

底部工具栏（直接点击切换页面）：

| 按钮 | 功能 |
|------|------|
| **日历** | 返回日历主页 |
| **打卡** | 打卡提醒与确认 + 待办管理 |
| **好友** | 好友圈动态 |
| **统计** | 月度数据统计 |
| **设置** | 导出导入、主题、好友圈配置 |

---

## 好友圈配置教程（详细步骤）

好友圈功能需要一个免费的 Supabase 云数据库来同步数据。以下是完整配置步骤：

### 第一步：注册 Supabase 账号

1. 打开浏览器，访问 [https://supabase.com](https://supabase.com)
2. 点击右上角 **Start your project** 按钮
3. 选择 **Sign in with GitHub**（推荐）或用邮箱注册
4. 完成登录后进入 Dashboard

### 第二步：创建项目

1. 在 Dashboard 页面，点击 **New Project** 按钮
2. 填写项目信息：
   - **Organization**: 选择或创建一个组织
   - **Project name**: 随便填，比如 `work-calendar`
   - **Database password**: 设置一个密码（记住它，但本项目不需要用）
   - **Region**: 选择 **Northeast Asia (Tokyo)** 或 **Southeast Asia (Singapore)**（离国内近）
3. 点击 **Create new project**，等待约 1 分钟创建完成

### 第三步：获取连接信息

1. 项目创建完成后，点击左侧菜单最下方的 **Project Settings**（齿轮图标）
2. 点击 **API** 选项卡
3. 找到以下两个信息并复制：
   - **Project URL**: 类似 `https://xxxxxxxx.supabase.co`
   - **anon public key**: 类似 `sb-eyJhbGxxxxxxxxxxxnR5cCI6IkpXVCJ9.xxxxx...`

   ![Supabase 配置示例](docs/screenshots/image-3.png)

### 第四步：创建数据库表

1. 在 Supabase Dashboard 左侧菜单，点击 **SQL Editor**
2. 点击 **New query**
3. 复制以下全部 SQL 粘贴到编辑器中：
![SQL Editor](docs/screenshots/sql-editor.png)

```sql
-- 上班日历 - 好友圈数据库初始化
-- 在 Supabase Dashboard > SQL Editor 中执行

-- 用户资料表
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_id SERIAL UNIQUE,
  nickname TEXT NOT NULL DEFAULT '',
  avatar TEXT DEFAULT '',
  username TEXT UNIQUE,
  password_hash TEXT,
  linked_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- 动态表
CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL DEFAULT '',
  image_url TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- 点赞表
CREATE TABLE IF NOT EXISTS post_likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ,
  UNIQUE(post_id, user_id)
);

-- 评论表
CREATE TABLE IF NOT EXISTS post_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- 好友关系表
CREATE TABLE IF NOT EXISTS friendships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  friend_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ,
  UNIQUE(user_id, friend_id)
);

-- 用户数据同步表（日历/待办/提醒等本地数据云端备份）
CREATE TABLE IF NOT EXISTS user_data (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  data JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 启用 RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE friendships ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_data ENABLE ROW LEVEL SECURITY;

-- 获取有效用户ID（如果当前用户有 linked_id 则返回 linked_id，否则返回自身）
CREATE OR REPLACE FUNCTION get_effective_user_id()
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
STABLE
AS $$
DECLARE
  uid UUID;
  linked UUID;
BEGIN
  uid := auth.uid();
  SELECT linked_id INTO linked FROM profiles WHERE id = uid;
  RETURN COALESCE(linked, uid);
END;
$$;

-- Profiles: 所有人可读，本人可写（通过 linked_id 关联）
CREATE POLICY "profiles_select" ON profiles FOR SELECT USING (true);
CREATE POLICY "profiles_insert" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update" ON profiles FOR UPDATE USING (auth.uid() = id OR get_effective_user_id() = id);

-- Posts: 所有人可读，有效用户可写删
CREATE POLICY "posts_select" ON posts FOR SELECT USING (true);
CREATE POLICY "posts_insert" ON posts FOR INSERT WITH CHECK (get_effective_user_id() = user_id);
CREATE POLICY "posts_delete" ON posts FOR DELETE USING (get_effective_user_id() = user_id);

-- Likes: 所有人可读，有效用户可写删
CREATE POLICY "likes_select" ON post_likes FOR SELECT USING (true);
CREATE POLICY "likes_insert" ON post_likes FOR INSERT WITH CHECK (get_effective_user_id() = user_id);
CREATE POLICY "likes_delete" ON post_likes FOR DELETE USING (get_effective_user_id() = user_id);

-- Comments: 所有人可读，有效用户可写删
CREATE POLICY "comments_select" ON post_comments FOR SELECT USING (true);
CREATE POLICY "comments_insert" ON post_comments FOR INSERT WITH CHECK (get_effective_user_id() = user_id);
CREATE POLICY "comments_delete" ON post_comments FOR DELETE USING (get_effective_user_id() = user_id);

-- Friendships: 有效用户相关可读写
CREATE POLICY "friendships_select" ON friendships FOR SELECT
  USING (get_effective_user_id() = user_id OR get_effective_user_id() = friend_id);
CREATE POLICY "friendships_insert" ON friendships FOR INSERT WITH CHECK (get_effective_user_id() = user_id);
CREATE POLICY "friendships_update" ON friendships FOR UPDATE
  USING (get_effective_user_id() = friend_id);
CREATE POLICY "friendships_delete" ON friendships FOR DELETE
  USING (get_effective_user_id() = user_id OR get_effective_user_id() = friend_id);

-- User Data: 有效用户可读写
CREATE POLICY "user_data_select" ON user_data FOR SELECT USING (get_effective_user_id() = user_id);
CREATE POLICY "user_data_insert" ON user_data FOR INSERT WITH CHECK (get_effective_user_id() = user_id);
CREATE POLICY "user_data_update" ON user_data FOR UPDATE USING (get_effective_user_id() = user_id);

-- 管理员重置函数（软删除，保留数据可恢复）
CREATE OR REPLACE FUNCTION reset_all_data()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM profiles WHERE id = get_effective_user_id() AND display_id = 1
  ) THEN
    RAISE EXCEPTION '仅管理员可操作';
  END IF;

  UPDATE post_comments SET deleted_at = NOW() WHERE deleted_at IS NULL;
  UPDATE post_likes SET deleted_at = NOW() WHERE deleted_at IS NULL;
  UPDATE posts SET deleted_at = NOW() WHERE deleted_at IS NULL;
  UPDATE friendships SET deleted_at = NOW() WHERE deleted_at IS NULL;
  UPDATE profiles SET deleted_at = NOW() WHERE deleted_at IS NULL AND display_id != 1;
END;
$$;

-- 管理员恢复函数（从回收站恢复）
CREATE OR REPLACE FUNCTION restore_all_data()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM profiles WHERE id = get_effective_user_id() AND display_id = 1
  ) THEN
    RAISE EXCEPTION '仅管理员可操作';
  END IF;

  UPDATE post_comments SET deleted_at = NULL WHERE deleted_at IS NOT NULL;
  UPDATE post_likes SET deleted_at = NULL WHERE deleted_at IS NOT NULL;
  UPDATE posts SET deleted_at = NULL WHERE deleted_at IS NOT NULL;
  UPDATE friendships SET deleted_at = NULL WHERE deleted_at IS NOT NULL;
  UPDATE profiles SET deleted_at = NULL WHERE deleted_at IS NOT NULL;
END;
$$;

-- 管理员清空回收站（永久删除）
CREATE OR REPLACE FUNCTION empty_trash()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM profiles WHERE id = get_effective_user_id() AND display_id = 1
  ) THEN
    RAISE EXCEPTION '仅管理员可操作';
  END IF;

  DELETE FROM post_comments WHERE deleted_at IS NOT NULL;
  DELETE FROM post_likes WHERE deleted_at IS NOT NULL;
  DELETE FROM posts WHERE deleted_at IS NOT NULL;
  DELETE FROM friendships WHERE deleted_at IS NOT NULL;
  DELETE FROM profiles WHERE deleted_at IS NOT NULL;
END;
$$;

-- 查询回收站统计
CREATE OR REPLACE FUNCTION get_trash_stats()
RETURNS TABLE(table_name text, count bigint)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM profiles WHERE id = get_effective_user_id() AND display_id = 1
  ) THEN
    RAISE EXCEPTION '仅管理员可操作';
  END IF;

  RETURN QUERY SELECT 'profiles'::text, (SELECT COUNT(*) FROM profiles WHERE deleted_at IS NOT NULL);
  RETURN QUERY SELECT 'posts'::text, (SELECT COUNT(*) FROM posts WHERE deleted_at IS NOT NULL);
  RETURN QUERY SELECT 'comments'::text, (SELECT COUNT(*) FROM post_comments WHERE deleted_at IS NOT NULL);
  RETURN QUERY SELECT 'likes'::text, (SELECT COUNT(*) FROM post_likes WHERE deleted_at IS NOT NULL);
  RETURN QUERY SELECT 'friendships'::text, (SELECT COUNT(*) FROM friendships WHERE deleted_at IS NOT NULL);
END;
$$;

CREATE OR REPLACE FUNCTION get_trash_sizes()
RETURNS TABLE(table_name text, deleted_count bigint, total_size text)
LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM profiles WHERE id = get_effective_user_id() AND display_id = 1) THEN
    RAISE EXCEPTION '仅管理员可操作';
  END IF;
  RETURN QUERY SELECT 'profiles'::text, (SELECT COUNT(*) FROM profiles WHERE deleted_at IS NOT NULL), pg_size_pretty((SELECT pg_total_relation_size('profiles')));
  RETURN QUERY SELECT 'posts'::text, (SELECT COUNT(*) FROM posts WHERE deleted_at IS NOT NULL), pg_size_pretty((SELECT pg_total_relation_size('posts')));
  RETURN QUERY SELECT 'comments'::text, (SELECT COUNT(*) FROM post_comments WHERE deleted_at IS NOT NULL), pg_size_pretty((SELECT pg_total_relation_size('post_comments')));
  RETURN QUERY SELECT 'likes'::text, (SELECT COUNT(*) FROM post_likes WHERE deleted_at IS NOT NULL), pg_size_pretty((SELECT pg_total_relation_size('post_likes')));
  RETURN QUERY SELECT 'friendships'::text, (SELECT COUNT(*) FROM friendships WHERE deleted_at IS NOT NULL), pg_size_pretty((SELECT pg_total_relation_size('friendships')));
END;
$$;

CREATE OR REPLACE FUNCTION reset_selected(p_tables TEXT[])
RETURNS void LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM profiles WHERE id = get_effective_user_id() AND display_id = 1) THEN RAISE EXCEPTION '仅管理员可操作'; END IF;
  IF 'comments' = ANY(p_tables) THEN UPDATE post_comments SET deleted_at = NOW() WHERE deleted_at IS NULL; END IF;
  IF 'likes' = ANY(p_tables) THEN UPDATE post_likes SET deleted_at = NOW() WHERE deleted_at IS NULL; END IF;
  IF 'posts' = ANY(p_tables) THEN UPDATE posts SET deleted_at = NOW() WHERE deleted_at IS NULL; END IF;
  IF 'friendships' = ANY(p_tables) THEN UPDATE friendships SET deleted_at = NOW() WHERE deleted_at IS NULL; END IF;
  IF 'profiles' = ANY(p_tables) THEN UPDATE profiles SET deleted_at = NOW() WHERE deleted_at IS NULL AND display_id != 1; END IF;
END;
$$;

CREATE OR REPLACE FUNCTION restore_selected(p_tables TEXT[])
RETURNS void LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM profiles WHERE id = get_effective_user_id() AND display_id = 1) THEN RAISE EXCEPTION '仅管理员可操作'; END IF;
  IF 'comments' = ANY(p_tables) THEN UPDATE post_comments SET deleted_at = NULL WHERE deleted_at IS NOT NULL; END IF;
  IF 'likes' = ANY(p_tables) THEN UPDATE post_likes SET deleted_at = NULL WHERE deleted_at IS NOT NULL; END IF;
  IF 'posts' = ANY(p_tables) THEN UPDATE posts SET deleted_at = NULL WHERE deleted_at IS NOT NULL; END IF;
  IF 'friendships' = ANY(p_tables) THEN UPDATE friendships SET deleted_at = NULL WHERE deleted_at IS NOT NULL; END IF;
  IF 'profiles' = ANY(p_tables) THEN UPDATE profiles SET deleted_at = NULL WHERE deleted_at IS NOT NULL; END IF;
END;
$$;

CREATE OR REPLACE FUNCTION empty_selected(p_tables TEXT[])
RETURNS void LANGUAGE plpgsql SECURITY DEFINER AS $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM profiles WHERE id = get_effective_user_id() AND display_id = 1) THEN RAISE EXCEPTION '仅管理员可操作'; END IF;
  IF 'comments' = ANY(p_tables) THEN DELETE FROM post_comments WHERE deleted_at IS NOT NULL; END IF;
  IF 'likes' = ANY(p_tables) THEN DELETE FROM post_likes WHERE deleted_at IS NOT NULL; END IF;
  IF 'posts' = ANY(p_tables) THEN DELETE FROM posts WHERE deleted_at IS NOT NULL; END IF;
  IF 'friendships' = ANY(p_tables) THEN DELETE FROM friendships WHERE deleted_at IS NOT NULL; END IF;
  IF 'profiles' = ANY(p_tables) THEN DELETE FROM profiles WHERE deleted_at IS NOT NULL; END IF;
END;
$$;

-- 注册账号（用户名+密码哈希，绑定到当前匿名用户）
CREATE OR REPLACE FUNCTION register_username(p_username TEXT, p_password_hash TEXT)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  existing_id UUID;
BEGIN
  SELECT id INTO existing_id FROM profiles WHERE username = p_username AND deleted_at IS NULL;
  IF existing_id IS NOT NULL THEN
    RETURN json_build_object('error', '用户名已存在');
  END IF;

  UPDATE profiles SET username = p_username, password_hash = p_password_hash
  WHERE id = auth.uid();

  IF NOT FOUND THEN
    INSERT INTO profiles (id, nickname, username, password_hash)
    VALUES (auth.uid(), p_username, p_username, p_password_hash);
  END IF;

  RETURN json_build_object('user_id', auth.uid());
END;
$$;

-- 登录账号（验证密码，通过 linked_id 关联，不迁移数据）
CREATE OR REPLACE FUNCTION login_username(p_username TEXT, p_password_hash TEXT)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  target_user UUID;
  curr UUID;
BEGIN
  curr := auth.uid();

  SELECT id INTO target_user FROM profiles
  WHERE username = p_username AND password_hash = p_password_hash AND deleted_at IS NULL;

  IF target_user IS NULL THEN
    RETURN json_build_object('error', '用户名或密码错误');
  END IF;

  IF target_user = curr THEN
    RETURN json_build_object('user_id', curr);
  END IF;

  -- 设置 linked_id，指向目标用户
  INSERT INTO profiles (id, nickname, linked_id)
  VALUES (curr, 'linked', target_user)
  ON CONFLICT (id) DO UPDATE SET linked_id = target_user;

  RETURN json_build_object('user_id', target_user);
END;
$$;

-- 索引
CREATE INDEX IF NOT EXISTS idx_posts_user ON posts(user_id);
CREATE INDEX IF NOT EXISTS idx_posts_time ON posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_likes_post ON post_likes(post_id);
CREATE INDEX IF NOT EXISTS idx_comments_post ON post_comments(post_id);
CREATE INDEX IF NOT EXISTS idx_friendships_user ON friendships(user_id);
CREATE INDEX IF NOT EXISTS idx_friendships_friend ON friendships(friend_id);
CREATE INDEX IF NOT EXISTS idx_profiles_username ON profiles(username) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_profiles_deleted ON profiles(deleted_at);
CREATE INDEX IF NOT EXISTS idx_posts_deleted ON posts(deleted_at);
CREATE INDEX IF NOT EXISTS idx_likes_deleted ON post_likes(deleted_at);
CREATE INDEX IF NOT EXISTS idx_comments_deleted ON post_comments(deleted_at);
CREATE INDEX IF NOT EXISTS idx_friendships_deleted ON friendships(deleted_at);

-- 存储桶（用于帖子图片）
INSERT INTO storage.buckets (id, name, public) VALUES ('post-images', 'post-images', true) ON CONFLICT (id) DO NOTHING;

-- 存储策略：所有人可读，登录用户可上传和删除
CREATE POLICY "post_images_select" ON storage.objects FOR SELECT USING (bucket_id = 'post-images');
CREATE POLICY "post_images_insert" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'post-images');
CREATE POLICY "post_images_delete" ON storage.objects FOR DELETE USING (bucket_id = 'post-images');
```

4. 点击右下角 **Run** 按钮执行
5. 看到 `Success. No rows returned` 表示成功

### 第五步：开启匿名登录

1. 在 Supabase Dashboard 左侧菜单，点击 **Authentication**![Authentication 菜单](docs/screenshots/image.png)
2. 点击 **Providers** 选项卡![Providers 选项卡](docs/screenshots/image-1.png)
3. 找到 **Allow anonymous sign-ins**，将开关**打开**
4. 点击 **Save** 保存![开启匿名登录](docs/screenshots/image-2.png)

> 💡 账号系统基于匿名认证 + 数据库函数实现，用户名和密码哈希存储在 profiles 表中，无需配置邮箱服务。

### 第六步：在 App 中配置

1. 打开上班日历 App
2. 点击底部工具栏 **设置**
3. 找到 **好友圈服务配置** 区域
4. 填入第三步获取的：
   - **Project URL**: 粘贴你的 URL
   - **Anon Key**: 粘贴你的 Key
5. 点击 **保存配置**
6. 点击 **测试连接**，会显示详细诊断结果，全部通过即可

### 第七步：开始使用

1. 点击底部工具栏 **好友** 进入好友圈
2. 点击 **我的** 标签页，复制你的**数字ID**（如 `1`、`2`）发给朋友
3. 朋友在 **好友** 标签页输入你的数字ID，点击添加
4. 你收到好友申请后点击同意
5. 之后就可以互相看到动态了！

---

## 账号注册与数据同步教程

### 为什么需要注册账号？

- 不注册：使用匿名用户，UUID 可能变化，数据会丢失
- 注册后：UUID 绑定到账号，**永不变化**，换设备登录即可恢复

### 注册步骤

1. 完成上方「好友圈配置教程」的全部步骤（确保 Supabase 服务已配置好）
2. 打开 App → **设置** → **账号** 区域
3. 输入**用户名**（2-20个字符，支持中英文、数字、下划线）
4. 输入**密码**（至少4个字符）
5. 点击 **注册**
6. 显示「注册成功」即完成

> 注册时会自动创建匿名会话并绑定用户名，密码以 SHA-256 哈希存储，不明文保存。

### 登录（换设备）

1. 在新设备上配置好 Supabase 服务（同上）
2. **设置** → **账号** → 输入相同的用户名和密码
3. 点击 **登录**
4. 登录后自动同步云端数据

### 数据同步

注册账号后，可以开启自动同步功能：

1. **设置** → **数据同步**
2. 点击 **自动同步：开启**
3. 之后每次修改日历、待办、提醒等数据，都会自动上传云端
4. 换设备登录同一账号，自动从云端拉取最新数据
5. 多台设备同时在线，数据通过云端实时同步

### 导航栏自定义

可以关闭不需要的功能入口：

1. **设置** → **导航栏设置**（点击标题展开）
2. 点击开关按钮关闭/开启功能
3. 日历和设置为固定项，不可关闭

### 注意事项

- Supabase 免费额度：50,000 月活用户、500MB 数据库、1GB 存储空间，日常使用完全够用
- Anon Key 是公开密钥，安全的，不会泄露数据（有行级安全策略保护）
- 一个 Supabase 项目可以多人共用，每个人只需要在 App 里填相同的 URL 和 Key
- 需要开启 **Allow anonymous sign-ins**（匿名登录）
- 图片上传需要在 SQL Editor 中执行存储桶相关 SQL（见上方第四步）
- 账号用户名全局唯一，注册后不可修改
- 忘记密码暂不支持找回，请牢记密码
- 多端登录同一账号即可同步数据，无需额外配置

---

## 技术栈

| 平台 | 技术 |
|------|------|
| 桌面端 | Electron + 原生 HTML/CSS/JS |
| 安卓端 | Capacitor + Web 技术 |
| 数据存储 | localStorage (本地) / Supabase (云端同步) |
| 通知 | Electron Notification API / Capacitor LocalNotifications |
| 好友圈后端 | Supabase (PostgreSQL + Auth) |
| 农历 | 寿星万年历算法 (1900-2100) |
| 应用更新 | GitHub Releases + version.json 版本检查 |

## 应用更新（安卓端）

安卓端支持应用内自动检查更新：

1. **自动检查**：每次启动应用，5 秒后静默检查是否有新版本
2. **手动检查**：设置页面点击"检查更新"按钮
3. **更新流程**：发现新版本 → 弹窗显示更新日志 → 点击"立即更新" → 跳转浏览器下载 APK

更新检查通过 GitHub 上的 `version.json` 文件实现，该文件包含最新版本号、APK 下载链接和更新日志。

### 发版流程

1. 更新 `package.json` 版本号
2. 更新 `android/app/build.gradle` 中的 `versionCode` 和 `versionName`
3. 更新 `version.json` 中的版本信息
4. 更新 `README.md` 更新日志
5. 构建签名 APK 并上传到 GitHub Release
6. 推送代码到 GitHub

## 安装运行

### 桌面端（Windows）

```bash
# 安装依赖
npm install

# 启动应用
npm start

# 打包为 exe
npm run pack
```

### 安卓端

```bash
# 安装依赖
npm install

# 同步到 Android 项目
npx cap sync android

# 使用 JDK 21 构建签名 APK（需要配置 local.properties 签名信息）
cd android
JAVA_HOME="C:/Program Files/Java/jdk-21" ./gradlew assembleRelease
```

生成的签名 APK 位于 `android/app/build/outputs/apk/release/app-release.apk`

> **注意**：构建签名 APK 需要在 `android/local.properties` 中配置签名信息，详见 CLAUDE.md。

## 项目结构

```
├── src/
│   ├── index.html          # 主页面
│   ├── utils.js            # 共享工具函数（escapeHtml、日期、toast）
│   ├── renderer.js         # 入口：全局状态、路由、事件监听、初始化
│   ├── calendar.js         # 日历网格、日期导航、详情面板
│   ├── todos.js            # 待办 CRUD、弹窗、提醒
│   ├── reminders.js        # 打卡视图、提醒设置、通知调度、喝水记录
│   ├── stats.js            # 月度统计视图、统计导出
│   ├── settings.js         # 设置视图、主题、开机自启
│   ├── social.js           # 好友圈 UI、下拉刷新、无限滚动
│   ├── supabase.js         # Supabase API（认证、社交、同步、管理员）
│   ├── web-api.js          # localStorage 数据层、平台适配
│   ├── updater.js          # 应用更新检查（版本比较、更新弹窗）
│   ├── styles.css          # 主样式
│   ├── social.css          # 好友圈样式
│   ├── lunar.js            # 农历转换库（寿星万年历）
│   ├── holidays.js         # 节假日数据（2025-2027）
│   └── lib/
│       └── supabase.min.js # Supabase JS 本地库
├── main.js                 # Electron 主进程
├── preload.js              # Electron 预加载脚本
├── set-icon.js             # 打包后设置 .exe 图标
├── supabase-setup.sql      # 数据库初始化 SQL（完整版，含索引和存储桶）
├── version.json            # 版本信息（用于应用内更新检查）
├── android/                # Capacitor Android 项目
├── assets/                 # 应用图标
├── capacitor.config.json   # Capacitor 配置
├── package.json
├── 启动上班日历.bat          # Windows 启动脚本
└── 启动上班日历.vbs          # Windows 静默启动脚本
```

## 安卓权限

| 权限 | 用途 |
|------|------|
| `INTERNET` | 网络访问（好友圈同步） |
| `POST_NOTIFICATIONS` | 发送通知（打卡提醒、待办提醒） |
| `SCHEDULE_EXACT_ALARM` | 精确定时提醒 |
| `RECEIVE_BOOT_COMPLETED` | 开机启动提醒 |
| `REQUEST_INSTALL_PACKAGES` | 应用内更新下载 APK |

## License

MIT

---

## 更新日志

### v3.17.44 (2026-09-14) — 通知可靠性修复 + 自检升级
- **修复通知 ID 重复（真实缺陷）**：旧 ID 算法为「秒级基准 + 自增计数 + 随机数(0~999)」，计数与随机数可互相抵消；注入插件 mock 实测批量调度 56 条通知时出现**重复 ID**（后一条覆盖前一条 → 部分提醒静默不响）。改为「秒级基准 + 自增序号」，复测 56 条全部唯一。
- **通知自检升级（设置 → 🔍 诊断通知问题）**：输出内容扩充为 版本 / 通知权限 / 精确闹钟权限 / 通知渠道(importance·sound) / 待发送通知分类计数 / 最近一次调度结果；真机看不到 console，复制该报告即可远程定位。
- **调度结果留痕**：`window.__notifLastSchedule` 记录每次调度的生成数、成功数、丢弃数与剩余配额，用于确认「闹钟到底有没有排上」。
- 说明：本次代码侧全链路已用 Capacitor 插件 mock 回归（渠道创建、56 条调度、exact/idle 标志、0 错误）；若真机仍不响，请把自检报告发来，问题在系统权限或电池优化侧。

### v3.17.43 (2026-09-13) — 紧急修复 v3.17.42 崩溃 + 通知调度迁移（S4.2）
- **修复线上崩溃**：v3.17.42 精简 shims 删除了 `window.isCapacitorPlatform` 等绑定，但多个模块仍以**裸名**调用 → 真机「未处理的 Promise 拒绝: isCapacitorPlatform is not defined」。受影响的链路：通知调度、会话恢复、统计导出、更新检查。
- **全模块显式 import**：`notifications.js` / `stats.js` / `updater.js` / `social.js` / `renderer.js` 补齐显式导入（`supabase/client.js` 对 `getProfile` 用动态 import 破循环依赖），彻底摆脱 window 垫片。
- **S4.2 通知调度迁移**：新增 `src/lib/notifications.js`（调度算法零改动）；`reminders.js` 733→48 行，只留数据函数。
- **修复启动延迟**：`renderer.js` 就绪门仍在等待已删除的 `renderCalendar` → v3.17.42 每次启动空等 5 秒才加载数据。
- **修复通知交互**：点击通知跳转 / 确认打卡后刷新 的死引用 `switchView`、`renderCalendar` 改用 Vue 钩子。
- **审计工具**：新增 `barename-audit.cjs`（垫片绑定差集 × 裸名调用），后续裁剪垫片必须零残留。
- 实测：构建通过；`scheduleReminderNotifications()` / `scheduleTodoReminders()` 回归 ok、0 错误；calendar/clockin/social/stats/settings 遍历 0 错误

### v3.17.42 (2026-09-11) — 重构阶段 4 · 经典层下线
- **S4.3 死壳删除**：`index.html` 341→143 行（删除 `.app` 界面壳与 `.toolbar`；`body.life-mode` 下 toolbar 本就永久隐藏，Vue 侧边栏为唯一导航）
- **S4.4 渲染层退役**：`calendar.js` 260→37 行 / `todos.js` 106→41 行 / 删除 `settings.js`（190 行）/ `renderer.js` 689→190 行，仅保留启动引导
- **S4.5 shims 收窄**：148→65 绑定；`window.refreshAllData` 改绑 dataService
- ⚠️ 该版本因垫片裁剪漏检「裸名调用」导致通知链路崩溃，请直接使用 v3.17.43

### v3.17.41 (2026-09-11) — 重构阶段 3b/4a · 数据服务迁移
- **新增 `src/lib/dataService.js`**：Vue 侧数据刷新唯一入口（拉取日历/待办/提醒/记账 → 写 Pinia store → 触发纯重渲染 → 过渡期发布 window 镜像）
- **`calendarStore`** 不再从 `window.allData` 灌数据；`syncFromWindow()` 改为直接从原生桥重新拉取
- **刷新钩子纯重渲染**：`__refreshCalendarGrid` / `__refreshStats` 不再隐式读 window 镜像（保存后 store 自身状态已最新）
- **设置页** 6 处 `window.refreshAllData` 改走 `dataService.refreshAllData()`（同步/下载/导入/恢复路径全覆盖）
- **诊断出口** `window.__dataService.refreshAllData()`（排查"同步后不刷新"类问题）
- 实测：冷启动 daysData 正常、打卡保存链路 store/界面同步、`refreshAllData()` 端到端 0 错误
- **死壳审计**：`.app` 59 个 id 中 48 个仍被经典脚本引用 → 删除 DOM 必须与经典渲染层同批（阶段 4 策略已记入计划 §9）

### v3.17.40 (2026-09-11) — 重构阶段 3（第一批）· Vue 去 window 数据镜像
- **S3.1a `todoStore`**：初始状态不再取 `window.allTodos`（改 `ref([])`，数据由 `loadTodos()` 经原生桥加载）；`isDone()` 改查自身状态；`deleteTodo()`/`updateTodo()` 先更新自身状态再**发布**到 window（过渡期兼容，阶段 4 移除）
- **S3.1b `reminderStore`**：`reminders`/`reminderRecords` 初始为空；`refreshFromWindow()`/`refreshReminderList()`/`refreshReminderHistory()` 增加类型守卫，不再把 window 当数据源
- **S3.2a `TodoModal`**：农历换算改为 `import { lunarToSolar } from '../utils.js'`；并修复隐患——文件内原有同名本地包装函数，直接 import 同名会造成自我递归，改为 import 原名 + 本地薄封装 `lunarDateToSolar`
- 原则：Vue 不再**读** window 镜像；仍保留**写**（经典层未下线，属过渡期兼容）
- 实测：`window.allReminders` 仍被 store 发布（4 条）；打卡页喝水 8 杯 + 提醒 24 元素 + 待办 4 行；日历 Vue 网格 35 格；记账占比条 4 段；总览时间线 5 行；**0 未捕获错误**
- **顺序修订**：执行中发现 S3.1c 反向依赖 S4.1（`window.allData` 由经典层 `loadAllData()` 产出），故与数据服务迁移合并推进（详见 `docs/重构计划-2026-09-11.md` §9）
- **版本**：3.17.39 → 3.17.40（versionCode 76 → 77）

### v3.17.39 (2026-09-11) — 重构阶段 2 · lifeEngine 稳健化
- **S2.1 统一 DOM 写入助手**：新增 `needEl/$el/setText/setHtml/setProp/setStyle/classOp/focusFormField`——宿主缺失时**只告警一次**（`[life] 缺少元素 #id（写入已跳过）`），绝不抛错
- **S2.2 裸写全量替换**：69 处 → 0（属性 66 / style 2 / classList 1）。教训：首版正则被**箭头函数体内的 `;`** 截断导致构建 PARSE_ERROR，改用**括号/字符串深度感知扫描器**；并改用 `.mjs` 做模块级语法校验（`node --check` 不够严格）
- **S2.3 失败隔离**：`renderAll` 10 个渲染函数各自 `try/catch`（单模块异常不再中断整条渲染链）；`init` 绑定阶段同样隔离；弹层聚焦改走 `focusFormField()`
- 实测：7 个生活视图遍历 0 错误 0 告警；**注入移除 4 个容器** → 4 条精确告警 + 0 未捕获错误 + 其余模块照常渲染（改动前会抛错并弹致命浮层）
- **版本**：3.17.38 → 3.17.39（versionCode 75 → 76）

### v3.17.38 (2026-09-11) — 重构阶段 1 · 存储与 API 单真值
依据 `docs/重构计划-2026-09-11.md` 阶段 1 执行（全程 5 阶段，用户已确认）：
- **S1.1 主题单一真值**：`appStore` 在创建时即应用主题（接管原先由经典 `renderer.js` 调 `window.loadTheme()` 的冷启动职责）；删除经典 `settings.js` 的 `setTheme`/`loadTheme`、`shims.js` 两处桥接及 `renderer.js` 的调用块。主题唯一真值 = `calendar-theme`，唯一写入者 = `appStore`
- **S1.2 导航设置单一真值**：删除 `renderer.js` 中 55 行经典导航设置 IIFE（其目标按钮位于经典死壳内），唯一真值 = `calendar-nav-items`（由 `LifeWorkbench.vue` / `SettingsPage.vue` 管理）
- **S1.3 存储读写配对**：`lifeEngine.loadState` 改为优先 `__storage.get`（与 `saveState` 的 `set` 成对），旧数据回退 `getRaw` → `localStorage`，键名与结构不变、数据不迁移
- **S1.4 消除裸全局调用**：`reminders.js` 的 `showToast(...)` → `window.showToast?.(...)`
- 新增 `docs/重构回归清单.md`（R1–R12 用例、通用探针、冒烟铁律与阶段 0 基线快照）；打基线标签 `refactor-base`
- 实测：冷启动主题应用（purple → `body.dataset.theme=purple`，A `--accent` = B `--plum` = `#7e57c2`）、主题持久化、生活数据 24 条记录正常加载、导航显隐同步、记账占比条回归、全流程 0 未捕获错误
- **版本**：3.17.37 → 3.17.38（versionCode 74 → 75）

### v3.17.37 (2026-09-11) — 两区域融合：提示 / 主题 / 数据 / 渲染统一
把「工作模块（上班日历）」与「生活工作台」从"各有一套"合并为"共用一套"，消除二者之间的重复实现与区别对待：
- **提示机制合一**：原先两套实现、两个宿主（`utils.showToast` 自建元素 / `lifeEngine.toast` 用 `#toast`），配色、位置（70px vs 28px）、时长（1800ms vs 2400ms）均不同。现统一为唯一实现 + 唯一宿主 `#toast`：`utils.showToast` 委托 `window.__lifeToast`（未就绪时按同一行为兜底），样式统一走 `styles.css` 全局 `.toast`（`--toast-bg` 随主题 / bottom 92px / 20px 圆角 / 2400ms），`ripple.js` 的成功涟漪包装不受影响
- **主题令牌打通**：生活工作台原先使用固定暖纸调色板，仅 dark/cosmic 在 `styles.css` 被重映射，其余 13 套主题下区域 A 随主题变色而区域 B 不变。现 `.life-app` 全部令牌改为锚定主题令牌派生（`--paper:var(--bg)`、`--life-card:var(--card)`、`--ink:var(--text)`、`--tint-*` 由 `--text/--card/--hover/--work/--trip` 混合），15 套主题下两区域同色系同步联动；dark/cosmic 保留更精细的对比度覆盖
- **喝水记录收口到 Vue**：原先 Vue 模板只留空容器（`ClockinPage.vue:76/83`），由经典 `reminders.js` 注入并直写 `water-records`（与 `reminderStore` 双写入者）。现 `ClockinPage.vue` 响应式自渲染（8 杯进度、−/+、点击杯位），`reminderStore` 为唯一写入者；删除经典 4 个函数与 `shims.js` 4 处 `window.*` 桥接
- **停止反向调用经典渲染器**：9 处 Vue 组件（CalendarView/ColorPicker/NoteEditor/ReminderList/StatusButtons/TagEditor/TodoItem×2/TodoModal）原先调用 `window.renderCalendar?.()` 重复渲染已隐藏的经典 DOM，现统一走 Vue 自身的 `__refreshCalendarGrid?.()`
- **失效调用清理**：经典函数删除后遗留 5 处 `renderClockinView()` 调用（会抛 ReferenceError），改为调用 Vue 刷新钩子
- 新增审查报告 `docs/融合与一致性审查报告-2026-09-11.html`：P0 3 项（经典死壳 DOM、lifeEngine 约 98 处无守卫写入、经典-Vue 双向耦合）、P1 5 项、P2 4 项，含三阶段调整顺序
- **版本**：3.17.36 → 3.17.37（versionCode 73 → 74）

### v3.17.36 (2026-09-11) — 根治：showToast 误删生活工作台 #toast 宿主
- **完整根因**：生活工作台的提示宿主是 `<div class="toast" id="toast">`；工作模块（待办/提醒/好友/设置/备注）走 `utils.showToast()`，其原实现用 `document.querySelector('.toast')` 清理上一条提示 → **命中并 remove() 了 life 的 `#toast`**，而自建元素不带 id、2.1 秒后自删。于是工作模块弹过任意提示后，`#toast` 从 DOM 彻底消失，此后生活工作台任何带提示的操作（删除记录等）执行 `getElementById('toast').textContent` 即抛 `Cannot set properties of null` 并弹致命浮层
- **逐帧核对**：报错栈 `nM`(toast) ← `sM`(deleteRecord) ← `HTMLDocument`(文档级 click 委托 `a==='delete'&&sM(i)`)，从 v3.17.32 的 APK 中解出 bundle 按行列切片确认
- **修复**：`utils.showToast()` 改为只清理自建的 `#legacy-toast`（自建元素补上 id），不再触碰其他 toast 宿主
- 配合 v3.17.35 的 `ensureOverlayHost` 自愈、委托 `try/catch` 异常隔离、`initWhenReady` 就绪检查，该类崩溃彻底消除
- 实测：`showToast()` 后 life `#toast` 完好；复现原路径（工作模块提示 → 生活工作台删除记录）提示正常、0 未捕获错误、无浮层
- **版本**：3.17.35 → 3.17.36（versionCode 72 → 73）

### v3.17.35 (2026-09-11) — 崩溃修复：删除记录时 textContent of null
- **根因**：`deleteRecord()` 末尾的 `toast('记录已删除')` 无空值保护，`#toast` 取不到时直接写 `el.textContent` 抛 `Cannot set properties of null`，被全局错误处理器渲染成致命浮层（安卓端实测于 v3.17.32）
- **修复**：新增 `ensureOverlayHost()`——`#toast`/`#confetti` 缺失时动态重建（挂 `.life-app`，无 `.life-app` 时挂 body 并注入内联样式）；`toast()`/`celebrate()` 全部改走该助手，建不出宿主时降级为 `console.warn` 不再崩溃
- **交互异常隔离**：文档级 click 委托整体包 `try/catch`，单个动作失败仅告警（`[life] action failed: …`），不再升级为未捕获错误与致命浮层
- **markup 就绪检查**：`initLife()` 改为 `initWhenReady()` 有限重试（8×120ms），界面未就绪时不再因 `getElementById` 返回 null 崩溃
- 实测：移除 `#toast` 后删除记录仍正常提示、0 未捕获错误；移除 `#confetti` 后庆祝路径正常；无 `.life-app` 降级路径 toast 挂 body 仍可见
- **版本**：3.17.34 → 3.17.35（versionCode 71 → 72）

### v3.17.34 (2026-09-10) — 记账理财·消费结构占比条
- **饼图下方新增横向堆叠占比条**：与「月度预算」进度条同风格（10px 高、20px 圆角、主题轨道色），各消费分类按占比分段着色，与饼图扇区一一对应；最后一段自动吸收四舍五入误差（总长恒 100%）；无支出时整体隐藏，饼图显示「暂无支出」占位，无布局错乱
- **图例恢复百分比**：v3.17.31 移除后图例只剩「色点+分类名」，本次恢复行尾百分比（图例 grid 第三列样式一直保留，正好补上）
- **根因修复图例错位**：`styles.css` 的 `.legend-item::before`（考勤统计色点伪元素）为全局规则，伪元素成为 grid 匿名第一项占据第 1 列，把生活工作台图例「色点/名称/百分比」挤错位换行；作用域收窄为 `.ratio-legend .legend-item::before`，StatsPage 考勤图例不受影响（回归验证通过）
- 三主题（cosmic/dark/default）实测：占比条/图例/饼图配色随主题令牌联动；新增记账实时刷新
- **版本**：3.17.33 → 3.17.34（versionCode 70 → 71）

### v3.17.33 (2026-09-10) — 主题颜色统一
- **根因修复跨主题配色脱节**：社交页/好友/我的/待办/提醒/设置等页面引用了从未定义的 CSS 变量（`--text1`/`--text-secondary`/`--bg-card`/`--success`/`--warning`），回退到硬编码浅色值，深色/彩色主题下文字不可读、颜色与全局不搭
- `styles.css` 新增 `body` 层别名映射（`--text1`→`--text`、`--text-secondary`→`--text3`、`--bg-card`→`--card`、`--success`→`--work`、`--warning`→`--trip`），全部随 15 套主题联动；别名必须挂 body 层——var() 在定义处解析，放 `:root` 取不到 body 上的主题令牌
- 硬编码颜色清理：`#e53935` → `var(--danger)`（SocialPage/FriendsTab/TodoItem/ActionSheet/social.css/index.html/renderer.js/styles.css）；权限状态徽章 ok/bad/warn → `var(--work)`/`var(--danger)`/`var(--trip)`（SettingsPage + settings.js）；accent 兜底紫 `#9d8cff` 清理、头像渐变改 `color-mix(var(--accent))`；灰阶 `#333/#666/#999/#ccc` → `var(--text/--text2/--text3)`
- 多主题实测（default/dark/cosmic）：社交三 Tab、好友输入框、设置页文字卡片颜色全部随主题正确联动
- **版本**：3.17.32 → 3.17.33（versionCode 69 → 70）

### v3.17.32 (2026-09-10) — 日历点击展开/收起底部详情区
- **点击日期 → 底部详情面板展开/收起切换**：点击某天直接展开下方详情面板（出勤状态/颜色/标签/备注/待办），再次点击同一天收起；点击其他天切换内容。**移除了原内联 day-expand-panel 独立小窗口**（含其全部模板/逻辑/样式：expandAnchor、expandTags、expandTodos、expandUndone、expandDateCN）
- 点击详情区空白处同样收起面板；新增 `detail-slide` 过渡动画（上滑淡入/淡出）
- 面板内完成状态/颜色/标签/备注标记后，面板保持展开便于连续操作，对应折叠区自动收起；DetailPanel 移除 `marked` emit，收起路径统一由 `selectedDate` 驱动
- 清理未使用导入（useAppStore、internalDate）
- **版本**：3.17.31 → 3.17.32（versionCode 68 → 69）

### v3.16.2 (2026-07-11) — 代码审查修复 M1–M4 + 版本元数据修正
- **M1 面积图周边界对齐**：`WeeklyArea` 周网格线改为按真实周一边界映射（由 `StatsPage` 传入 `weekBoundaries`），不再等距切分；caption「按周」名副其实
- **M2 里程碑连跨**：连续打卡一次跨过多个里程碑（如 6→31 天）时只庆祝最高档，避免重复撒花；基线守卫不变
- **M3 图例色阶对齐**：忙闲图例四档的背景渐变/透明度改为与日格 `.busy-heat` 完全一致（.14/.20/.26/.33），强化「色越深越忙」映射
- **M4 渐变 id 唯一**：`WeeklyArea` 用 Vue `useId()` 生成唯一渐变 id（清理非法字符），替换硬编码 `areaFill`，多实例不串色
- **修复版本元数据 bug**：`android/app/build.gradle` 原硬编码 `versionName "3.13.1"` / `versionCode 28`，导致已发 APK 自报旧版本、更新检查永不收敛（无限弹更新且覆盖安装失败）；现与 `version.json` 对齐为 `3.16.2` / `36`
- **版本**：3.16.1 → 3.16.2（versionCode 35 → 36）

### v3.16.1 (2026-06-29) — Phase 5 收尾增强（里程碑庆祝 + 信息可读性）
- **成长苗里程碑庆祝**：连续打卡跨过 7 / 30 / 100 天时，触发 Phase 4 花瓣庆祝（`window.__celebrate`，premium 守卫在 `signature.js` 内部），同时给成长苗卡片一个轻量脉冲反馈（`milestone-flash`），形成「数据可视化 → 招牌瞬间」闭环；加载历史连胜时仅记录基线、不误触发
- **忙闲热力图例**：日历网格下方新增「忙闲」色阶图例（4 级同款 `color-mix` 色块 + 「色越深越忙」说明），与日格叠色同源，降低色阶理解成本
- **面积图 hover 提示**：`WeeklyArea.vue` 新增鼠标悬停定位最近数据点，浮动 tooltip 显示「X日 · 忙闲 N」并带曲线标记点；指针事件仅在 `.weekly-area` 容器，主题感知、`prefers-reduced-motion` 不影响（纯定位，无动画）
- **版本**：3.16.0 → 3.16.1（versionCode 34 → 35）

### v3.16.0 (2026-06-29) — Phase 5 数据与信息（信息密度升级）
- **忙闲热力月历**：月历日格内叠加忙闲色阶（暖色=忙，基于待办/备注/标签/打卡综合密度），闲置日保持清爽；`data-busy` 强度 0–4 分级，`color-mix` 主题感知、尊重 reduced-motion
- **统计环形月览**：`StatsRing.vue` SVG 环形图按状态占比（上班/休息/出差/请假…）着色，中心显示已记录天数，图例同步
- **每周面积图**：`WeeklyArea.vue` 当月每日忙闲密度的平滑面积曲线，按周划分网格、主题色渐变填充，与日历热力同源
- **连续打卡成长苗**：`GrowthPlant.vue` SVG 植物随连续打卡天数生长（种子→嫩芽→小苗→灌木→树→满树繁花），里程碑换形态，轻摆动画尊重 reduced-motion
- **架构**：三项可视化均为数据展示、常驻可见（不依赖 premium 开关）；颜色全部读取 CSS 变量 / `color-mix`，跟随主题切换；动画均受 `prefers-reduced-motion` 守卫
- **版本**：3.15.3 → 3.16.0（versionCode 33 → 34）

### v3.15.3 (2026-06-29) — Phase 4 招牌瞬间（记忆点成型）
- **主题切换绽放**：切换主题时在屏幕中心绽放一圈主题色辉光环（`color-mix` 主题感知、additive 混色、缓出扩散），由 `body[data-theme]` 变更驱动，复用 Phase 0 单一 RAF
- **启动闪屏**：App 启动 / 从托盘唤醒时全屏 LOGO（SVG `stroke-dashoffset` 描边绘制）+ 星海汇聚动画，≤1.2s 自动隐藏、点击/Esc 可跳过
- **成功涟漪**：打卡成功 / 保存成功 / 任务完成时从点击点扩散成功色涟漪（主题感知绿色）；通过拦截全局 `showToast` 一处接入，覆盖所有成功提示，亦支持 `calendar:success` 事件
- **花瓣庆祝**：连续打卡里程碑（7/30/100 天）从顶部飘落花瓣，密度随里程碑递增；`ReminderList` 打卡成功派发 `calendar:celebrate` 事件，引擎挂在 `EffectLayer` 全局画布
- **架构**：Phase 4 效果全部并入 Phase 0 `effectRegistry` + `EffectLoop` 单一 RAF，受 `premium` 总开关与 `prefers-reduced-motion` 守卫（premium 关闭 / reduced-motion 时闪屏降级极简、canvas 类效果停绘）
- **版本**：3.15.2 → 3.15.3（versionCode 32 → 33）

### v3.15.2 (2026-06-29) — Phase 3 氛围与生命感（宇宙感拉满）
- **背景呼吸**：全局辉光层（`body[data-theme]::after`）缓慢明暗呼吸，纯 `opacity` 关键帧、合成层零重排，cosmic 星云采用更缓更克制的节奏
- **鼠标视差**：指针位置写入 CSS 变量 `--px`/`--py`，背景辉光随光标轻微位移（系数 ~14px，< 0.05 视口），与呼吸分别作用于 `transform`/`opacity` 互不打架
- **光标辉光拖尾**：跟随指针的渐隐光点（上限 18 点，`lighter` 加色混色），颜色取主题 `--accent`
- **节气粒子**：依月份切换 雪（冬）/ 星尘（夏，主题色）/ 花瓣（春）/ 落叶（秋），数量随屏宽自适应（24–70）、`DPR≤2`、随主题与季节换色
- **架构**：Phase 3 全部效果并入 Phase 0 的 `effectRegistry` + `EffectLoop` 单一 RAF，受 `premium` 总开关与 `prefers-reduced-motion` 守卫；`premium` 关闭时纯 CSS 氛围效果（`html.fx-off`）归位静止
- **版本**：3.15.1 → 3.15.2（versionCode 31 → 32）

### v3.15.1 (2026-06-29) — Phase 2 微交互（手感质变）
- **磁吸倾斜卡片**：新增 `effects/tilt.js`，全局 `pointermove` 委托（rAF 节流）按光标位置计算 `perspective` 倾斜（`rotateX/Y`）+ 轻抬升，离开平滑复位
- **应用范围**：统计卡、设置卡（SettingsSection）、日历日格、好友圈动态卡均接入 `data-tilt`，可按元素 `data-tilt-max/lift/persp` 微调
- **零冲突设计**：采用内联 `transform` 注入，不与既有 `:hover` 抬升 / `:active` 缩放 / `dayIn` 入场动画打架；倾斜过程临时关闭 `transform` 过渡以「跟手」
- **守卫完备**：受 `premium` 总开关与 `prefers-reduced-motion` 守卫；仅 `mouse/pen` 生效（触屏跳过），离开/滚动/失焦即复位
- **空状态品牌插画**：新增 `EmptyIllustration.vue`，手绘风 SVG 三意象（星海 / 苗 / 日历拟人），跟随主题色（`--accent` / `--text3`），带轻柔浮动与星点呼吸（尊重 reduced-motion）
- **接入空状态**：统计空（星海）、好友圈空（日历拟人）、待办空（苗）三处空态替换为品牌插画 + 文案
- **版本**：3.15.0 → 3.15.1（versionCode 30 → 31）

### v3.15.0 (2026-06-29) — Phase 1 质感与排版
- **标题字体性格**：引入衬线中文标题字体栈（Noto Serif SC / Songti SC / STSong），用于日历诗意条与统计区块标题，营造编辑感（离线优先，不依赖远程字体）
- **数字等宽对齐**：统计数字、月份标题、记录日期、标签次数统一 `tabular-nums`（`tnum`），列项对齐更稳定
- **玻璃颗粒质感**：6 类玻璃卡片叠加 `feTurbulence` 极淡噪声（`opacity 0.035` + `overlay` 混合），在不影响可读性的前提下增加材质感
- **每日诗意 / 节气文案**：日历顶栏新增诗意条，按节气/季节轮换短句（纯本地数据，离线可用）
- **按钮墨水波纹**：全局 `pointerdown` 委托生成主题色涟漪，受 `premium` 总开关与 `prefers-reduced-motion` 守卫
- **列表错落入场**：记录列表 / 标签统计采用递增 `delay` 的错落浮现（独立 `translate` 属性，不与 hover 冲突，尊重 reduced-motion）
- **版本**：3.14.0 → 3.15.0

### v3.14.0 (2026-06-29) — 全主题重构 + 导航动效 + 详情面板修复
- **视觉重构**：15 套主题全量重做，统一为渐变背景 + `color-mix` 派生的毛玻璃卡片，每套主题都有独立色彩性格
- **氛围升级**：新增「更浓辉光层」增强背景光晕；卡片层叠加毛玻璃质感，默认主题「星海绽放」宇宙感更突出
- **动效统一**：全主题接入轻动效——卡片入场 `cardIn`、hover 抬升、基于 View Transitions API 的主题/页面过渡
- **导航体验**：5 个页面切换改为方向感知动画（前进/后退/淡入），底部新增滑动指示块；导航栏散落 emoji 全部替换为 SVG 图标
- **Bug 修复**：详情面板再次点击同一日期无法收起 —— 修复 `DetailPanel` 的 prop 同步守卫，父组件置空时正确收起
- **工程改进**：新增「一键启动器」生产/开发模式脚本，移除旧 `启动上班日历.bat`；`.gitignore` 排除 `.workbuddy/` 工作记忆目录
- **版本**：3.13.1 → 3.14.0

### v3.13.1 (2026-07-07) — Electron 修复与自适应布局
- **关键修复**：Electron 页面切换不显示 — main.js 加载策略修复，开发模式走 Vite dev server 编译 Vue SFC
- **修复**：Electron 启动崩溃 — `isDev` 变量重复声明导致 SyntaxError
- **修复**：喝水记录 emoji 显示为问号 — 💧 字符被损坏恢复
- **修复**：页面布局不自适应窗口宽度 — 移除 `.app`/`#app`/`.toolbar` 的 `max-width: 420px` 硬编码，改为 `700px` 自适应
- **改进**：新增一键构建启动脚本 `启动上班日历.bat`，双击即可构建+启动
- **改进**：Electron 默认窗口尺寸从 420×620 加大到 520×720

### v3.3.1 (2026-06-12) — 待办通知修复与高清导出
- **关键修复**：待办提醒不通知 — 通知 ID 限制在 Java int 范围内（±2^31），防止 Capacitor 静默丢弃
- **关键修复**：待办提醒缺少轮询兜底 — 移除 Capacitor 路径的 early return，与打卡提醒一致采用预调度+轮询双保险
- **修复**：统计导出图片分辨率低 — canvas 从 2 倍提升到 3 倍缩放，逻辑宽度从 400px 增至 480px（输出 1440px）
- **修复**：逐日记录截断计数使用 indexOf 线性查找 — 改用索引变量，O(1) 计算剩余条数

### v3.3.0 (2026-06-12) — 安全加固与全面质量审查
- **安全修复**：添加 CSP（Content-Security-Policy）阻止外部脚本注入
- **安全修复**：移除 CDN fallback，防止供应链攻击
- **安全修复**：导入数据禁止覆盖 Supabase 配置，防止服务器劫持
- **安全修复**：设置页 Anon Key 改为密码掩码显示
- **修复**：visibilitychange 监听器累积泄漏 — 改用具名函数单次注册
- **修复**：通知 ID 碰撞概率高 — 使用 crypto.getRandomValues + 计数器
- **修复**：saveReminders 的 updatedAt 在 localStorage 中丢失 — 改用包装对象存储
- **修复**：自动同步错误静默丢失 — 添加 .catch() 错误处理
- **修复**：统计图片导出高度计算不足导致记录被截断
- **修复**：硬编码版本号改为从 version.json 动态读取
- **改进**：store.days 自动清理超过 90 天的墓碑记录，防止数据无限增长
- **改进**：weeklyDone 自动清理超过 60 天的旧记录
- **改进**：待办 IPC 调用添加 try-catch 和回滚机制
- **改进**：开机自启仅在 Windows 平台注册 IPC
- **改进**：头像 URL 统一使用 sanitizeUrl 校验
- **改进**：preload.js safeOn 改用 channel 级别监听器管理
- **改进**：移除 sendTestNotification 中 7 个 alert() 调试弹窗
- **改进**：writeFileSync 全部添加 try-catch 防止磁盘满崩溃
- **改进**：silent catch 块添加 console.error 日志

### v3.1.8 (2026-06-06) — 新功能与自动更新
- **新功能**：待办编辑 — 点击 ✎ 按钮编辑已有待办，无需删除重建
- **新功能**：更多状态类型 — 请假、年假、病假、事假，统计页同步显示
- **新功能**：标签自动补全 — 输入时自动显示历史标签建议，Tab 键快速补全
- **新功能**：下拉刷新 — 好友圈下拉触发刷新
- **新功能**：无限滚动 — 滑到底部自动加载更多历史动态
- **新功能**：好友申请红点 — 好友标签显示未处理申请数量
- **新功能**：喝水记录 — 打卡页面添加喝水计数器
- **新功能**：统计导出 — 一键将月度统计导出为 PNG 图片
- **新功能**：应用内更新检查 — 启动时自动检查新版本，设置页手动检查
- **新数据**：2027 年中国法定节假日
- **修复**：休息日/请假等非工作日自动跳过打卡提醒
- **修复**：好友圈删除帖子后缓存未清除导致帖子仍然显示

### v3.1.7 (2026-06-06) — 打包优化
- **改进**：APK 签名配置，使用 apksigner v2/v3 签名方案
- **改进**：构建脚本优化

### v3.1.6 (2026-06-06) — 智能同步修复
- **关键修复**：同步后数据被恢复 — 使用"墓碑"机制标记删除，同步时正确处理删除操作
- **关键修复**：多端修改冲突 — 使用 `updatedAt` 时间戳比较，保留最新修改
- **新功能**：单向同步按钮 — "上传本地数据"和"下载云端数据"，手动控制同步方向
- **改进**：同步逻辑优化 — 每条数据独立比较时间戳，而非整体覆盖

### v3.1.5 (2026-06-06) — 多端数据同步修复
- **关键修复**：多端数据不同步 — `saveDayData()` 保存后不触发同步通知，导致电脑标记的数据无法同步到手机
- **关键修复**：同步通知不发送 — `notifyDataChanged()` 检查不存在的 `store.syncEnabled`，移除检查直接发送
- **关键修复**：同步后 UI 不刷新 — 添加 `refreshAllData()` 函数，同步完成后自动刷新日历、待办、打卡等所有视图
- **关键修复**：同步循环问题 — `sync-write` 使用 `saveStoreSilent()` 避免触发循环同步
- **关键修复**：同步后通知不更新 — `sync-write` 完成后调用 `scheduleReminders()` 重新调度通知
- **关键修复**：多端数据覆盖问题 — 使用 `updatedAt` 时间戳比较，保留最新版本数据
  - days：比较 `updatedAt`，保留最新记录
  - todos：按 id 比较 `updatedAt`，保留最新版本
  - reminders：比较 `updatedAt`，保留最新配置
  - reminderRecords：按日期和 id 比较 `at` 时间戳，保留最新打卡记录
- **改进**：`autoSyncPush()` 返回 Promise，支持同步完成后执行操作
- **改进**：所有数据写入操作添加 `updatedAt` 时间戳（saveDay、addTodo、updateTodo、saveReminders）

### v3.1.4 (2026-06-06) — 数据同步彻底修复
- **关键修复**：PC 和手机数据不同步 — `getEffectiveUserId()` 在清除数据后返回匿名 UUID 而非关联用户 ID，导致两端读写不同行
- **修复**：`getMyProfile()` 清除数据后查不到 profile — 查询不再过滤 `deleted_at`

### v3.1.3 (2026-06-06) — 精确闹钟权限修复
- **关键修复**：Android 提醒延迟 15 分钟 — 检查并引导开启精确闹钟权限（`SCHEDULE_EXACT_ALARM`），无此权限系统会延迟执行
- 首次设置提醒时自动弹出系统权限设置页

### v3.1.2 (2026-06-06) — 通知延迟修复 + 版本同步
- **关键修复**：通知延迟 — 轮询间隔从 30 秒缩短到 10 秒，打卡提醒误差 ≤10 秒
- **修复**：Android 版本号同步 — versionName 从 1.5.0 更新到 3.1.2，与 package.json 一致
- **改进**：Electron 通知添加 `requireInteraction`，通知常驻不自动消失

### v3.1.1 (2026-06-06) — Bug 修复与安全改进
- **新功能**：头像上传 — 点击设置页头像选择本地图片，压缩后上传到 Supabase Storage，好友圈同步显示
- **新功能**：选择性清除/恢复数据 — 回收站勾选 动态/评论/点赞/好友/用户 单独操作，显示每项服务器占用大小
- **新功能**：通知震动 — 打卡提醒和待办提醒独立渠道，自定义震动模式
- **新功能**：提醒方式设置 — 每个提醒可单独设置声音🔔和震动📳，新增测试通知按钮
- **关键修复**：好友圈加载崩溃 — `getFeedPosts` 中 `user.id` 未定义导致 ReferenceError，整个好友圈无法加载
- **关键修复**：用户身份随机跳转 — session 过期时不再创建新匿名用户，改用保存的凭据自动恢复身份
- **关键修复**：admin 控件（清除云端数据、回收站）不在设置页显示 — `isAdmin()` 在 Supabase 初始化前执行导致永远返回 false
- **关键修复**：account linking 后所有写入操作（发帖、点赞、评论、加好友）静默失败 — 新增 `getEffectiveUserId()` 统一使用
- **关键修复**：管理员函数在 account linking 后报错"仅管理员可操作" — 服务端改用 `get_effective_user_id()` + 移除 `deleted_at` 过滤
- **关键修复**：颜色选择器、标签输入、待办弹窗、图片上传按钮无响应
- **关键修复**：添加待办、保存备注、发布/取消动态按钮无事件绑定
- **修复**：退出登录重新登录后设置页 ID/用户名显示错误
- **修复**：头像点击无反应 — 文件输入框与头像内容分离
- **修复**：退出登录后输入框无法交互 — 强制重置 disabled 状态
- **修复**：数据同步断裂 — `applyCalendarData` 正确合并到主存储，同步后重载内存数据
- **修复**：清除数据后恢复图片不显示 — 软删除不再删除存储桶文件，只有清空回收站才永久删除
- **修复**：恢复数据后回收站统计不刷新 — 恢复后立即刷新统计和日历界面
- **修复**：清除云端数据支持选择性清除 — 数据类型勾选框移到清除按钮上方，清除和恢复共用同一组选择
- **修复**：holidays.js 重复键 `2026-09-27`
- **修复**：Supabase CDN fallback 使用 `document.write()` 可能清空页面
- **修复**：sendFriendRequest 未过滤 `deleted_at`
- **修复**：Android 通知注册 `actionTypeId`，显示「已打卡」操作按钮
- **修复**：通知排期从 7 天扩展到 30 天
- **修复**：通知 ID 碰撞风险
- **修复**：Electron 待办通知双重弹窗
- **改进**：好友圈 likes/comments 并行查询 + 60 秒缓存 TTL，减少加载时间
- **改进**：`getFriendIds` 接受预计算 uid 参数，减少冗余请求
- **改进**：Windows 安装包体积从 158MB 精简到 108MB
- **清理**：删除废弃的 `bind_codes` 表和验证码函数（已被账号登录替代）
- **文档**：README SQL 完全同步，添加 Supabase 配置截图
- **文档**：更新项目结构，`.gitignore` 添加 `.claude/`

### v3.1.0 (2026-06-06) — 全面重构
- **代码拆分**：renderer.js (2004行) 拆分为 6 个模块：calendar.js、todos.js、reminders.js、stats.js、settings.js、utils.js
- **安全修复**：修复 8 处 XSS 漏洞（reminder label、tag text、showDiag、avatar URL）
- **统一工具函数**：escapeHtml / sanitizeUrl / escapeAttr / showToast 等移入 utils.js
- **安全改进**：导出数据不再包含 Supabase 凭据
- **稳定性**：localStorage 写入加 try/catch 防止 quota 超限崩溃
- **SQL 修复**：修正保留字 current_user 改为 curr

### v3.0.0 (2026-06-06) — 多端同步
- **多端同步**：登录同一账号，多台设备共享好友圈和日历数据
- **账号登录**：用户名+密码注册，数据通过 `linked_id` 关联，不再迁移数据
- **记住登录**：重启 App 自动恢复会话
- **移除验证码绑定**：改用账号登录实现跨设备，交互更简洁
- **自动同步**：开启后数据变更自动上传，登录时自动拉取
- 修复跨设备登录外键约束冲突
- 修复 Android 白屏问题（supabase.min.js 路径）

### v2.6.0 (2026-06-06) — 记住登录
- **记住登录**：注册/登录后保存凭据，App 重启自动恢复会话，无需重新登录
- **自动迁移**：session 过期时自动创建新匿名用户并迁移数据，用户无感知
- 退出登录会清除保存的凭据
- 修复退出登录后输入框不可交互的问题

### v2.5.1 (2026-06-06) — 账号系统修复
- **关键修复**：注册改用 RPC + 匿名认证，修复 Supabase 拒绝非标准邮箱格式的问题
- **关键修复**：登录时自动迁移旧用户数据到当前 session，跨设备登录后数据不丢失
- **修复**：管理员重置按钮不显示 — `isAdmin()` 增加 fallback 检查（通过 username 查询数据库）
- **修复**：退出登录后不显示注册按钮 — `logoutAccount()` 正确调用 `sb.auth.signOut()` 清除 session
- **优化**：减少 `signInAnonymously()` 调用次数，避免触发 Supabase 速率限制

### v2.5.0 (2026-06-06) — 安全与稳定性修复
- **安全修复**：修复多处 XSS 漏洞（统计页 note、待办文本、标签内容未转义）
- **安全修复**：好友动态头像/图片 URL 校验，仅允许 http(s) 协议
- **数据安全**：同步时合并 reminderRecords（打卡记录不再被云端覆盖丢失）
- **稳定性**：autoSyncPush 改为 3 秒防抖，减少无效网络请求
- **稳定性**：toggleLike 添加点击锁 + 验证 insert 结果，防止重复点赞
- **稳定性**：syncCalendarData 添加并发锁，防止多端同步冲突
- **稳定性**：compressImage 添加 onerror 回退，损坏图片不再挂起
- **稳定性**：scheduleTodoReminders 改为实时读取待办列表，新增待办即时生效
- **稳定性**：clearAllSocialData 分页删除存储文件，超过 100 个不再遗漏
- **稳定性**：CDN fallback 改用阻塞加载，解决竞态导致 Supabase 未初始化
- **体验**：changeMonth 在社交/设置页面不再闪烁跳转打卡页
- **体验**：导入数据严格校验日期格式，防止脏数据写入
- **体验**：likeCount 不会出现 NaN 或负数
- **体验**：input.oncancel 跨浏览器兼容（添加超时兜底）
- **修复**：usernameToEmail 保留大小写，不再产生冲突
- **修复**：loadStore 正确默认 reminders 属性
- **修复**：移除 lunarToSolar 未使用变量

### v2.4.0 (2026-06-06) — 账号系统
- 账号注册/登录：用户名+密码注册，数据绑定账号，不再依赖匿名用户
- 注册/登录前清除旧会话，避免匿名用户冲突
- 注册后立即创建 profile，确保数字 ID 分配
- 登录后自动同步云端数据
- 退出登录完整清理 session 和本地状态
- 主题风格可折叠收起，减少设置页长度
- 导航栏自定义：可关闭好友圈、统计等功能入口

### v2.3.0 (2026-06-06) — 数据同步
- 好友动态本地缓存：进入好友页秒开，后台静默刷新
- 数据同步功能：日历/待办/提醒等数据可同步到 Supabase 云端
- 用户绑定：通过 6 位验证码安全验证，防止他人冒用账号
- 自动同步：开启后每次数据变更自动上传，登录时自动拉取
- 新增 `user_data` 表

### v2.2.0 (2026-06-06) — 管理员与回收站
- 「清除云端数据」改为管理员专属功能：仅数字 ID 为 1 的用户可见
- 重置范围从当前用户数据改为服务器全部数据（所有用户）
- 新增回收站功能：重置的数据自动移入回收站，管理员可一键恢复或永久删除
- 通过 Supabase RPC 函数绕过 RLS 执行，服务端校验管理员身份
- 所有查询自动过滤已删除数据（软删除 `deleted_at` 字段）

### v2.1.0 (2026-06-05) — 键盘与动画
- 代码精简：移除冗余调用、未使用函数和变量
- 提取常量 `STATUS_CHARS`，消除硬编码
- 移除 HTML 按钮中的 emoji，统一纯文本风格
- 补充 post-modal 缺失的 slideUp 入场动画
- 所有按钮新增 CSS 波纹点击效果
- 新增键盘快捷键：←→ 翻月、T 键添加待办、Esc 关闭弹窗

### v2.0.0 (2026-06-05) — 全面重构
- 全面代码审核与优化，精简冗余逻辑
- 14 种主题风格：新增海洋、日落、玫瑰金、森林、咖啡、薰衣草、薄荷、石板
- UI 全面美化：弹窗动画、按钮反馈、选中高亮、今日强调、空状态图标
- 交互完善：
  - 触摸滑动切换月份
  - 弹窗点击遮罩关闭
  - 提醒时间输入按选择显示/隐藏
  - 每周重复待办支持当日完成切换
  - 新增"提前2小时"和"提前1天"提醒选项
  - 新增"远程"和"外勤"快捷标签
- 修复 `::after` 伪元素冲突（打卡指示与标签指示）
- 修复 `scheduleReminderNotifications()` 死代码路径
- 修复 `web-api.js` 默认数据结构不完整
- 优化月份切换性能（减少不必要的数据重载）

### v1.5.0 (2026-06-05) — 待办提醒与农历
- 待办事项支持设置提醒时间：准时提醒、提前5/10/15/30/60分钟
- 待办提醒通知推送（Electron 原生通知 + Android 本地通知）
- 修复打卡通知不提醒的问题
- 待办列表显示提醒标识
- 农历显示：日历格子显示农历，月份标题显示天干地支+生肖

### v1.4.0 (2026-06-05) — 图片动态
- 好友圈支持发布图片+文字动态
- 图片存储使用 Supabase Storage
- 设置页面新增「清除云端数据」功能
- 图片上传前自动压缩

### v1.3.0 (2026-06-05) — 数字ID
- 好友圈改用简单数字ID
- 连接测试升级为详细诊断面板
- 会话过期自动重新登录
- Supabase JS 库本地打包

### v1.2.0 (2026-06-05) — 好友圈
- 新增好友圈功能：发布动态、点赞评论、好友管理
- 个人主页：昵称修改、用户ID分享
- Supabase 配置移至设置页面

### v1.1.0 (2026-06-05) — 设置页面
- 新增设置页面：导出导入、主题切换、开机自启
- 待办和打卡按钮放大美化
- 点击已选中日期可收起详情面板

### v1.0.0 (2026-06-05) — 首发
- 日历视图：上班/休息/出差状态标记
- 打卡提醒：4个默认提醒，手动确认
- 通知推送：Electron + Android
- 待办管理：指定日期和每周重复
- 月度统计
- 6种主题风格
