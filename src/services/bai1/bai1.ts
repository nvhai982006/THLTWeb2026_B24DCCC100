import sanphamData from '@/models/tienich/sanpham';

export async function getDanhSachSanPham() {

  return {
    data: sanphamData,
    success: true,
  };
}