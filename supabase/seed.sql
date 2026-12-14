insert into public.projects (slug,title,description,technologies,repo_url,live_url,published,sort_order) values
('smart-school-management','Smart School Management','A school management platform with role-based access, attendance, gradebook, finance and reporting. In progress.','{MERN}','https://github.com/Hamza-Idiris/smart-school-management',null,true,1),
('qahwa-shop','Qahwa Shop','Coffee shop ordering with cashier, kitchen display and admin features.','{}','https://github.com/Hamza-Idiris/coffee-shop','https://qahwashop.netlify.app/',true,2),
('permit-system','Permit System','A mobile app concept for requesting home construction permits in Mogadishu.','{Flutter}','https://github.com/Hamza-Idiris/Permit-System',null,true,3),
('skillprint','SkillPrint','An online learning platform.','{}','https://github.com/Hamza-Idiris/SkillPrint',null,true,4),
('notebook','NoteBook','Details need verification.','{}','https://github.com/Hamza-Idiris/noteBook','https://hamza-noteapp.netlify.app/',true,5),
('spin-game','Spin Game','Details need verification.','{}','https://github.com/Hamza-Idiris/spin-game','https://myrandom.netlify.app/',true,6);
insert into public.skills (name,category,description,sort_order) values
('React','Frontend','',1),('Next.js','Frontend','',2),('JavaScript','Frontend','',3),('TypeScript','Frontend','',4),
('Node.js','Backend','',5),('Express.js','Backend','',6),('REST APIs','Backend','',7),
('MongoDB','Database','',8),('PostgreSQL / Supabase','Database','',9),
('Flutter','Mobile','',10),('Git','Other','',11),('GitHub','Other','',12),('Responsive Design','Other','',13);
insert into public.experiences (kind,organization,title,description,end_date,sort_order) values
('education','Jamhuriya University of Science and Technology','Bachelor of Computer Application','Graduation: 2026.','2026-12-31',1);
insert into public.site_settings (id, email, github_username) values (1, 'xamuzamaxamed@gmail.com', 'hamza-idiris') on conflict (id) do nothing;
