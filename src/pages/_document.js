import Document, { Html, Head, Main, NextScript } from "next/document";

class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          {/* Basic meta */}
          <meta charSet="utf-8" />
          <meta name="description" content="Sample Next.js app with clean structure" />
          <link rel="icon" href="/favicon.ico" />
        </Head>
        <body>
          {/* className="bg-slate-900 text-slate-100" */}
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
