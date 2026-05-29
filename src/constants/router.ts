export const CATEGORIES: { id: string; path: string | null; icon: string }[] = [
  { id: "ban_do", path: "/ban-do", icon: "gis:map-route" },
  { id: "chi_tieu_nghi_quyet_dai_hoi", path: null, icon: "gis:map-route" },
  { id: "chi_tieu_nghi_quyet_dai_hoi_chi_tieu_kinh_te", path: "/chi-tieu-nghi-quyet-dai-hoi-chi-tieu-kinh-te", icon: "gis:map-route" },
  { id: "chi_tieu_nghi_quyet_dai_hoi_chi_tieu_van_hoa_xa_hoi", path: "/chi-tieu-nghi-quyet-dai-hoi-chi-tieu-van-hoa-xa-hoi", icon: "gis:map-route" }, 
  { id: "chi_tieu_nghi_quyet_dai_hoi_chi_tieu_moi_truong_do_thi", path: "/chi-tieu-nghi-quyet-dai-hoi-chi-tieu-moi-truong-do-thi", icon: "gis:map-route" },
  { id: "chi_tieu_nghi_quyet_dai_hoi_chi_tieu_chuyen_doi_so_cai_cach_hanh_chinh", path: "/chi-tieu-nghi-quyet-dai-hoi-chi-tieu-chuyen-doi-so-cai-cach-hanh-chinh", icon: "gis:map-route" },
  { id: "chi_tieu_nghi_quyet_dai_hoi_chi_tieu_quoc_phong_an_ninh", path: "/chi-tieu-nghi-quyet-dai-hoi-chi-tieu-quoc-phong-an-ninh", icon: "gis:map-route" },
  { id: "chi_tieu_nghi_quyet_dai_hoi_chi_tieu_xay_dung_dang_mat_tran_to_quoc", path: "/chi-tieu-nghi-quyet-dai-hoi-chi-tieu-xay-dung-dang-mat-tran-to-quoc", icon: "gis:map-route" },
  { id: "chi_tieu_nghi_quyet_hang_nam", path: null, icon: "gis:map-route" },
  { id: "chi_tieu_nghi_quyet_hang_nam_chi_tieu_kinh_te", path: "/chi-tieu-nghi-quyet-hang-nam-chi-tieu-kinh-te", icon: "gis:map-route" },
  { id: "chi_tieu_nghi_quyet_hang_nam_chi_tieu_van_hoa_xa_hoi", path: "/chi-tieu-nghi-quyet-hang-nam-chi-tieu-van-hoa-xa-hoi", icon: "gis:map-route" },
  { id: "chi_tieu_nghi_quyet_hang_nam_chi_tieu_moi_truong_do_thi", path: "/chi-tieu-nghi-quyet-hang-nam-chi-tieu-moi-truong-do-thi", icon: "gis:map-route" },
  { id: "chi_tieu_nghi_quyet_hang_nam_chi_tieu_cai_cach_hanh_chinh", path: "/chi-tieu-nghi-quyet-hang-nam-chi-tieu-cai-cach-hanh-chinh", icon: "gis:map-route" },
  { id: "chi_tieu_nghi_quyet_hang_nam_chi_tieu_quoc_phong_an_ninh", path: "/chi-tieu-nghi-quyet-hang-nam-chi-tieu-quoc-phong-an-ninh", icon: "gis:map-route" },
  // Nghị định 333
  { id: "chi_tieu_nghi_dinh_333_chi_tieu_kinh_te", path: "/chi-tieu-nghi-dinh-333-chi-tieu-kinh-te", icon: "gis:map-route" },
  { id: "chi_tieu_nghi_dinh_333_chi_tieu_van_hoa_xa_hoi", path: "/chi-tieu-nghi-dinh-333-chi-tieu-van-hoa-xa-hoi", icon: "gis:map-route" },
  { id: "chi_tieu_nghi_dinh_333_chi_tieu_moi_truong_do_thi", path: "/chi-tieu-nghi-dinh-333-chi-tieu-moi-truong-do-thi", icon: "gis:map-route" },
  { id: "chi_tieu_nghi_dinh_333_chi_tieu_cai_cach_hanh_chinh", path: "/chi-tieu-nghi-dinh-333-chi-tieu-cai-cach-hanh-chinh", icon: "gis:map-route" },
  { id: "chi_tieu_nghi_dinh_333_chi_tieu_quoc_phong_an_ninh", path: "/chi-tieu-nghi-dinh-333-chi-tieu-quoc-phong-an-ninh", icon: "gis:map-route" },
  { id: "cong_tac_dang", path: "/cong-tac-dang", icon: "fluent:people-community-12-filled" },
  { id: "hanh_chinh_cong", path: "/hanh-chinh-cong", icon: "fluent:people-community-12-filled" },
  { id: "hanh_chinh_cong_v2", path: "/hanh-chinh-cong-v2", icon: "gis:map-route" }, //TODO: bản tạm thời cho Hành chính công v2 ( còn cập nhật)
  { id: "hoi_dong_nhan_dan", path: "/hoi-dong-nhan-dan", icon: "fluent:people-community-12-filled" },
  { id: "kinh_te", path: "/kinh-te", icon: "fluent:people-community-12-filled" },
  { id: "kinh_te_ha_tang_do_thi", path: "/kinh-te-ha-tang-do-thi", icon: "gis:map-route" }, //TODO: bản tạm thời cho Kinh tế hạ tầng đô thị( còn cập nhật)
  { id: "kinh_te_xa_hoi", path: "/kinh-te-xa-hoi", icon: "fluent:people-community-12-filled" },
  { id: "mat_tran_to_quoc", path: "/mat-tran-to-quoc", icon: "fluent:people-community-12-filled" },
  { id: "phan_anh_khieu_nai", path: "/phan-anh-khieu-nai", icon: "fluent:people-community-12-filled" },
  { id: "quoc_phong_an_ninh", path: "/quoc-phong-an-ninh", icon: "tabler:shield-filled" },
  { id: "tong_quan", path: "/", icon: "ix:element-filled" },
  { id: "tong_quan_v1", path: "/tong-quan-v1", icon: "ix:element-filled" },
  { id: "tong_quan_v2", path: "/tong-quan-v2", icon: "ix:element-filled" },
  { id: "ubnd", path: null, icon: "fluent:people-community-12-filled" },
  { id: "van_hoa_xa_hoi", path: "/van-hoa-xa-hoi", icon: "fluent:people-community-12-filled" },
  { id: "van_hoa_xa_hoi_v2", path: "/van-hoa-xa-hoi-v2", icon: "gis:map-route" }, //TODO: bản tạm thời cho Kinh tế hạ tầng đô thị( còn cập nhật)
]

export const MENU_ITEMS: any[] = [
  { id: "0", name: "Quản lý danh mục", path: "/admin/danh-muc", icon: "mdi:file-document-outline" },
  { id: "1", name: "Quản lý dữ liệu", path: "/admin/du-lieu", icon: "mdi:file-document-outline" },
  { id: "2", name: "Quản lý trang", path: "/admin/trang", icon: "mdi:file-document-outline" },
  { id: "3", name: "Nút chức năng", path: "/admin/nut-chuc-nang", icon: "mdi:file-document-outline" },
  { id: "4", name: "Nhóm người dùng", path: "/admin/nhom-nguoi-dung", icon: "mdi:file-document-outline" },
  { id: "5", name: "Quản lý người dùng", path: "/admin/quan-ly-nguoi-dung", icon: "mdi:file-document-outline" },
  { id: "6", name: "Phân quyền", path: "/admin/phan-quyen", icon: "mdi:file-document-outline" },
];

export const MENU_ITEMS_DRAFT = [
  { id: "0", name: "Quản lý danh mục", path: "/admin/danh-muc", icon: "mdi:file-document-outline" },
  { id: "1", name: "Quản lý dữ liệu Công tác Đảng", path: "/admin/cong-tac-dang", icon: "mdi:file-document-outline" },
  { id: "2", name: "Quản lý dữ liệu Kinh tế xã hội", path: "/admin/kinh-te-xa-hoi", icon: "mdi:file-document-outline" },
  { id: "3", name: "Quản lý dữ liệu Công tác chính quyền", path: "/admin/cong-tac-chinh-quyen", icon: "mdi:file-document-outline" },
  {
    id: "4",
    name: "Hệ thống",
    icon: "mdi:folder-outline",
    children: [
      { id: "4_0", name: "Quản lý tài khoản", path: "/admin/tai-khoan", icon: "mdi:file-document-outline" },
      { id: "4_1", name: "Phân quyền", path: "/admin/phan-quyen", icon: "mdi:file-document-outline" },
    ],
  },
];
