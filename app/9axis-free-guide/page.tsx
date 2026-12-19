import type { Metadata } from "next";
import Image from "next/image";
import { H2, P, UL, Small, InlineLink, RelatedLinks } from "@/components/Prose";
import { CtaButton, APP_URL } from "@/components/CtaButton";
import { PrevNextNav } from "@/components/PrevNextNav";
import { pageMetadata } from "@/lib/seo";
import { ArticleJsonLd } from "@/components/JsonLd";
import { SHOWCASE_MODE, FREE_NOTE } from "@/lib/showcase";

export const metadata: Metadata = pageMetadata({
  title: SHOWCASE_MODE ? "IPO分析の9軸参考資料を全公開|折りたたみなしで読める" : "IPO分析の9軸参考資料を無料で全公開|折りたたみなしで読める",
  description:
    SHOWCASE_MODE ? "IPO分析の9軸それぞれの参考資料を、折りたたみなしで全文公開。登録前でも中身を確かめてから判断できます。" : "IPO分析の9軸それぞれの参考資料を、折りたたみなしで全文無料公開。登録前でも中身を確かめてから判断できます。",
  path: "/9axis-free-guide",
});

export default function NineAxisFreeGuidePage() {
  return (
    <article>
      <ArticleJsonLd
        title={SHOWCASE_MODE ? "IPO分析の9軸参考資料を全公開|折りたたみなしで読める" : "IPO分析の9軸参考資料を無料で全公開|折りたたみなしで読める"}
        description={SHOWCASE_MODE ? "IPO分析の9軸それぞれの参考資料を、折りたたみなしで全文公開。登録前でも中身を確かめてから判断できます。" : "IPO分析の9軸それぞれの参考資料を、折りたたみなしで全文無料公開。登録前でも中身を確かめてから判断できます。"}
        path="/9axis-free-guide"
      />
      <h1 className="mb-6 font-heading text-3xl font-bold text-brand-tealDark">
        {SHOWCASE_MODE ? "IPO分析の9軸参考資料を全公開|折りたたみなしで読める" : "IPO分析の9軸参考資料を無料で全公開|折りたたみなしで読める"}
      </h1>

      <P>「続きは会員登録後に」という表示を見て、閲覧をあきらめた経験はありませんか。</P>
      <P>
        「IPO企業情報AI分析レポート」では、9軸それぞれの参考資料を折りたたまずに全文公開しています。{SHOWCASE_MODE ? "どなたでも、全文をお読みいただけます。" : "登録前の方でも、無料会員の方と同じ内容をお読みいただけます。"}
      </P>
      <P>{FREE_NOTE}</P>
      <CtaButton href={APP_URL}>分析ページへ</CtaButton>

      <H2>折りたたまない理由</H2>
      <P>
        多くのサイトでは、詳しい情報ほど「続きは会員登録後」と隠されます。当調査室九課は、逆の考え方を選びました。
      </P>
      <P>
        {SHOWCASE_MODE ? "どこまで見せられるかを、隠さずお見せしています。" : "無料でどこまで見せられるかを、隠さずお見せしています。"}それが、信頼につながると考えています。実際に中身を確かめてから、会員登録をご判断いただけます。
      </P>

      <H2>公開している参考資料の中身</H2>
      <P>
        各銘柄の分析ページには、9つの軸それぞれに参考資料を用意しています。表やグラフを使った詳しいデータも、省略せずに掲載しています。
      </P>
      <P>
        9つの軸の詳しい内容は、<InlineLink href="/9axis-method">IPOの9軸分析メソッドとは?</InlineLink>でご紹介しています。
      </P>
      <div className="my-6 overflow-hidden rounded-2xl border border-brand-pale">
        <Image
          src="/guide/reference-ultra-short-summary.png"
          alt="超短期投資家向け参考資料1の例。IPO条件・資金調達サマリーの表が、折りたたみなしで表示されている"
          width={933}
          height={750}
          className="h-auto w-full"
        />
        <p className="bg-white px-4 py-2 text-center text-xs text-brand-subtle">
          サンプルデータによる例示です
        </p>
      </div>
      <div className="my-6 overflow-hidden rounded-2xl border border-brand-pale">
        <Image
          src="/guide/reference-ultra-short-vc.png"
          alt="需給・VC分析(流動性・ロックアップ・VC売却懸念)のドーナツグラフの例。株主構成と流通比率・ロックアップ・売り圧力がまとめて表示されている"
          width={1165}
          height={609}
          className="h-auto w-full"
        />
        <p className="bg-white px-4 py-2 text-center text-xs text-brand-subtle">
          サンプルデータによる例示です
        </p>
      </div>
      <div className="my-6 overflow-hidden rounded-2xl border border-brand-pale">
        <Image
          src="/guide/reference-nine-axis-radar.png"
          alt="短期投資家向け参考資料2の例。9軸それぞれのスコアをレーダーチャートと一覧バーで示したパフォーマンス・レーダーが、折りたたみなしで表示されている"
          width={1032}
          height={736}
          className="h-auto w-full"
        />
        <p className="bg-white px-4 py-2 text-center text-xs text-brand-subtle">
          サンプルデータによる例示です
        </p>
      </div>
      <div className="my-6 overflow-hidden rounded-2xl border border-brand-pale">
        <Image
          src="/guide/reference-long-term-financials-revenue.png"
          alt="長期投資家向け参考資料3の例。売上高・経常利益の推移グラフが、折りたたみなしで表示されている"
          width={948}
          height={587}
          className="h-auto w-full"
        />
        <p className="bg-white px-4 py-2 text-center text-xs text-brand-subtle">
          サンプルデータによる例示です
        </p>
      </div>
      <div className="my-6 overflow-hidden rounded-2xl border border-brand-pale">
        <Image
          src="/guide/reference-long-term-financials-metrics.png"
          alt="自己資本比率・ROE・PER・PBRなど主要経営指標の推移表と、株主構成の例。折りたたみなしで表示されている"
          width={940}
          height={757}
          className="h-auto w-full"
        />
        <p className="bg-white px-4 py-2 text-center text-xs text-brand-subtle">
          サンプルデータによる例示です
        </p>
      </div>

      {!SHOWCASE_MODE && (
        <>
      <H2>有料会員との違い</H2>
      <P>
        無料会員が読めるのは、毎月2銘柄までです。ただし、読める銘柄であれば話は別です。9軸の参考資料は、すべて省略なしでご覧いただけます。
      </P>
      <P>
        3銘柄目以降や過去の銘柄まで読みたい場合は、有料会員への登録をご検討ください。
      </P>
        </>
      )}

      <H2>まとめ</H2>
      <UL>
        <li>9つの軸それぞれの参考資料を、折りたたみなしで全文公開しています。</li>
        {SHOWCASE_MODE ? (
          <li>どなたでも、全銘柄の参考資料を省略なしでお読みいただけます。</li>
        ) : (
          <>
            <li>登録前の方でも、無料会員の方と同じ内容をお読みいただけます。</li>
            <li>無料で読めるのは毎月2銘柄までですが、その範囲内では参考資料は省略されません。</li>
          </>
        )}
      </UL>

      <H2>9軸の参考資料を実際にご覧ください</H2>
      <P>{FREE_NOTE}</P>
      <CtaButton href={APP_URL}>分析ページへ</CtaButton>

      <RelatedLinks
        links={[
          { href: "/9axis-method", label: "IPOの9軸分析メソッドとは" },
          { href: "/ai-reliability", label: "AIのIPO分析は信用できる?" },
          { href: "/for-beginners-and-advanced", label: "IPO分析は初心者から中上級者まで" },
        ]}
      />

      <PrevNextNav current="/9axis-free-guide" />

      <Small>
        本サイトの内容は、投資の勧誘や助言ではありません。判断材料の提供を目的としています。最終的な投資判断は、ご自身の責任でお願いします。
      </Small>
    </article>
  );
}
