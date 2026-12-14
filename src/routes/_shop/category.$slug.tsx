import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useCatalog } from "@/store";
import { useLang } from "@/hooks/use-shop";
import { Listing } from "@/components/shop/Listing";
import { validateListingSearch } from "@/lib/listing-search";
import { categories } from "@/data/categories";
import { matches } from "@/lib/selectors";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/_shop/category/$slug")({
  validateSearch: validateListingSearch,
  loader: ({ params }) => { const c = categories.find((x) => x.slug === params.slug); if (!c) throw notFound(); return { name: c.name }; },
  head: ({ loaderData }) => seo("meta.categoryTitle", "meta.description", { name: loaderData?.name.ar ?? "" }),
  component: CategoryPage,
  notFoundComponent: () => <div className="container-x py-16 text-center"><Link to="/" className="btn-primary">404</Link></div>,
  errorComponent: () => <div className="container-x py-16 text-center">Error</div>,
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const lang = useLang();
  const { t } = useTranslation();
  const cat = useCatalog((s) => s.categories.find((c) => c.slug === slug));
  const products = useCatalog((s) => s.products);
  if (!cat) return null;
  const base = products.filter((p) => p.categoryId === cat.id && (!search.sub || p.sub === search.sub) && (!search.q || matches(search.q, p.name.en, p.name.ar, ...p.tags)));
  return (
    <Listing title={cat.name[lang]} base={base} search={search} hideCategory onSearch={(s) => navigate({ to: ".", search: s, replace: true })}
      intro={cat.subcategories && <div className="mb-3 flex flex-wrap gap-2">{cat.subcategories.map((s) => <Link key={s.slug} to="." search={{ sub: s.slug }} aria-current={search.sub === s.slug ? "true" : undefined} className={`chip ${search.sub === s.slug ? "border-brand-500 text-brand-700" : ""}`}>{s.name[lang]}</Link>)}{(search.q || search.sub) && <Link to="." search={{}} className="chip text-brand-700">{t("search.clear")}</Link>}</div>} />
  );
}
