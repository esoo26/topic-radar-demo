// 읽기 모드 (R-08, #28). web/export_static.py가 만든다 — 직접 고치지 말 것.
// 화면의 /api/... 요청을 미리 저장한 data/ 파일로 바꿔 읽는다. 서버 모드에는 이 파일이 없다.
window.STATIC = {"main": "20261214-145719-pipeline", "runs": [{"run_id": "20261214-145719-pipeline", "topic": "AI와 노동"}, {"run_id": "20261215-195958-pipeline", "topic": "기후변화"}, {"run_id": "20261216-000420-pipeline", "topic": "원격근무"}]};
(function () {
  var realFetch = window.fetch.bind(window);
  var RUN_API = ["result", "report", "run", "query", "explore"];
  window.staticUrl = function (u) {
    var url = new URL(u, location.href);
    var m = url.pathname.match(/\/api\/([a-z]+)(\.md)?$/);
    if (!m) return null;
    var f = "data/" + m[1];
    if (RUN_API.indexOf(m[1]) >= 0) {
      f += "__" + (url.searchParams.get("run") || window.STATIC.main);
      var src = url.searchParams.get("src");
      if (src) f += "__" + src.split(",").join("-");
    }
    return f + (m[2] ? ".md" : ".json");
  };
  window.fetch = function (input, init) {
    var u = typeof input === "string" ? input : input.url;
    var s = window.staticUrl(u);
    if (!s) return realFetch(input, init);
    return realFetch(s).then(function (r) {
      if (r.ok) return r;
      return new Response(JSON.stringify({ error: "읽기 모드에서는 볼 수 없는 내용이에요." }),
        { status: 404, headers: { "Content-Type": "application/json" } });
    });
  };
})();
