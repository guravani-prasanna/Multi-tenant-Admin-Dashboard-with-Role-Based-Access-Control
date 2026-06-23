import { redirect } from 'next/navigation';

export default function ProductsRedirect() {
  // Redirect /products to the actual resources/projects dashboard page
  redirect('/dashboard/products');
}
