from sentence_transformers import SentenceTransformer

# SWAP MODEL HERE when upgrading
_MODEL_NAME = "all-MiniLM-L6-v2"

_model: SentenceTransformer | None = None


def _get_model() -> SentenceTransformer:
    global _model
    if _model is None:
        _model = SentenceTransformer(_MODEL_NAME)
    return _model


def get_embedding(text: str) -> list[float]:
    embedding = _get_model().encode(text)
    return embedding.tolist()
